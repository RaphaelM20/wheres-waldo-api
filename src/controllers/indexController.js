const { body, validationResult, matchedData } = require("express-validator");
const prisma = require("../../db/prisma");
const { json } = require("express");

const validateName = [body("name").trim().isAlpha()];

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const random = Math.floor(Math.random() * (i + 1));
    [array[i], array[random]] = [array[random], array[i]];
  }
  return array;
}

async function getImages(req, res) {
  const images = await prisma.image.findMany();

  return res.json(images);
}

async function gameStart(req, res) {
  const image = await prisma.image.findUnique({
    where: { id: parseInt(req.params.id) },
  });

  const character = await prisma.character.findMany({
    where: {
      imageId: parseInt(req.params.id),
    },
  });

  const shuffled = shuffle(character).slice(0, 3);
  console.log(shuffled);
  return res.json({ image, shuffled });
}

async function gameStartTimer(req, res) {
  const timer = await prisma.game.create({
    data: {
      imageId: parseInt(req.params.id),
      startTime: new Date(),
      name: null,
      time: null,
    },
  });

  return res.json(timer);
}

async function gameEndTimer(req, res) {
  const game = await prisma.game.findUnique({
    where: { id: req.params.gameId },
  });
  const timeTaken = new Date() - game.startTime;

  const updateGame = await prisma.game.update({
    where: { id: req.params.gameId },
    data: { time: timeTaken },
  });
  return res.json(updateGame);
}

async function saveName(req, res) {
  const updateGame = await prisma.game.update({
    where: { id: req.params.gameId },
    data: { name: req.body.name },
  });
  return res.json(updateGame);
}

async function checkCoordinate(req, res) {
  const { x, y, characterId } = req.body;

  const character = await prisma.character.findUnique({
    where: { id: parseInt(characterId) },
  });

  const tolerance = 0.05;
  const isCorrect =
    Math.abs(x - character.xPosition) < tolerance &&
    Math.abs(y - character.yPosition) < tolerance;

  return res.json({ correct: isCorrect });
}

async function getLeaderboard(req, res) {
  const showAll = req.query.all === "true";
  const imageId = parseInt(req.query.imageId);

  const leaderboard = await prisma.game.findMany({
    where: {
      name: { not: null },
      time: { not: null },
      imageId: imageId,
    },
    orderBy: {
      time: "asc",
    },
    take: showAll ? undefined : 5,
  });

  return res.json(leaderboard);
}

module.exports = {
  getImages,
  gameStart,
  gameStartTimer,
  gameEndTimer,
  saveName,
  checkCoordinate,
  getLeaderboard,
};
