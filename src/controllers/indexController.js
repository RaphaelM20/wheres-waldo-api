const {
  body,
  param,
  query,
  validationResult,
  matchedData,
} = require("express-validator");
const prisma = require("../../db/prisma");

const CHARACTERS_PER_GAME = 3;
// Max distance (as a fraction of image width/height) that still counts as a hit.
const HIT_TOLERANCE = 0.05;
// Faster than any human can open the target box and pick a name; makes
// scripted grid searches for character positions impractically slow.
const MIN_GUESS_INTERVAL_MS = 300;
const LEADERBOARD_SIZE = 5;
const NAME_MAX_LENGTH = 20;

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const random = Math.floor(Math.random() * (i + 1));
    [array[i], array[random]] = [array[random], array[i]];
  }
  return array;
}

function rejectInvalid(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
}

const isHit = (character, x, y) =>
  Math.abs(x - character.xPosition) < HIT_TOLERANCE &&
  Math.abs(y - character.yPosition) < HIT_TOLERANCE;

async function getImages(req, res) {
  const images = await prisma.image.findMany();
  return res.json(images);
}

// Creates a game session and picks its characters server-side. Character
// positions never leave the server; only id, name and avatar are returned.
const startGame = [
  param("imageId").isInt({ min: 1 }).toInt(),
  rejectInvalid,
  async (req, res) => {
    const { imageId } = matchedData(req);

    const image = await prisma.image.findUnique({
      where: { id: imageId },
      include: {
        characters: { select: { id: true, name: true, avatar: true } },
      },
    });
    if (!image) return res.status(404).json({ error: "Image not found" });

    const { characters, ...imageData } = image;
    const selected = shuffle(characters).slice(0, CHARACTERS_PER_GAME);

    const game = await prisma.game.create({
      data: {
        imageId,
        startTime: new Date(),
        characters: {
          create: selected.map((character) => ({ characterId: character.id })),
        },
      },
    });

    return res
      .status(201)
      .json({ id: game.id, image: imageData, characters: selected });
  },
];

const submitGuess = [
  param("gameId").isUUID(),
  body("x").isFloat({ min: 0, max: 1 }).toFloat(),
  body("y").isFloat({ min: 0, max: 1 }).toFloat(),
  body("characterId").isInt({ min: 1 }).toInt(),
  rejectInvalid,
  async (req, res) => {
    const { gameId, x, y, characterId } = matchedData(req);
    const now = new Date();

    // Claiming the guess slot atomically enforces the throttle and rejects
    // guesses on finished games, even under concurrent requests.
    const { count } = await prisma.game.updateMany({
      where: {
        id: gameId,
        time: null,
        OR: [
          { lastGuessAt: null },
          {
            lastGuessAt: {
              lte: new Date(now.getTime() - MIN_GUESS_INTERVAL_MS),
            },
          },
        ],
      },
      data: { lastGuessAt: now },
    });

    if (count === 0) {
      const game = await prisma.game.findUnique({
        where: { id: gameId },
        select: { time: true },
      });
      if (!game) return res.status(404).json({ error: "Game not found" });
      if (game.time !== null) {
        return res.status(409).json({ error: "Game already finished" });
      }
      return res.status(429).json({ error: "Too many guesses" });
    }

    const target = await prisma.gameCharacter.findUnique({
      where: { gameId_characterId: { gameId, characterId } },
      include: {
        character: { select: { xPosition: true, yPosition: true } },
      },
    });
    const correct = target !== null && isHit(target.character, x, y);

    if (!correct) return res.json({ correct, finished: false, time: null });

    await prisma.gameCharacter.updateMany({
      where: { gameId, characterId, foundAt: null },
      data: { foundAt: now },
    });

    const remaining = await prisma.gameCharacter.count({
      where: { gameId, foundAt: null },
    });
    if (remaining > 0) {
      return res.json({ correct, finished: false, time: null });
    }

    const game = await prisma.game.findUnique({ where: { id: gameId } });
    const finished = await prisma.game.update({
      where: { id: gameId },
      data: { time: now.getTime() - game.startTime.getTime() },
    });

    return res.json({ correct, finished: true, time: finished.time });
  },
];

const saveName = [
  param("gameId").isUUID(),
  body("name")
    .trim()
    .isLength({ min: 1, max: NAME_MAX_LENGTH })
    .matches(/^[\p{L}\p{N} _-]+$/u),
  rejectInvalid,
  async (req, res) => {
    const { gameId, name } = matchedData(req);

    // Only a finished, unnamed game can be named, and only once.
    const { count } = await prisma.game.updateMany({
      where: { id: gameId, time: { not: null }, name: null },
      data: { name },
    });
    if (count === 0) {
      return res
        .status(409)
        .json({ error: "Game is not finished or already has a name" });
    }

    return res.status(204).end();
  },
];

const getLeaderboard = [
  query("imageId").isInt({ min: 1 }).toInt(),
  query("all").optional().isBoolean().toBoolean(),
  rejectInvalid,
  async (req, res) => {
    const { imageId, all = false } = matchedData(req);

    const leaderboard = await prisma.game.findMany({
      where: { imageId, name: { not: null }, time: { not: null } },
      orderBy: { time: "asc" },
      take: all ? undefined : LEADERBOARD_SIZE,
      select: { id: true, name: true, time: true },
    });

    return res.json(leaderboard);
  },
];

module.exports = {
  getImages,
  startGame,
  submitGuess,
  saveName,
  getLeaderboard,
};
