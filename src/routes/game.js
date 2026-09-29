const { Router } = require("express");
const router = Router();
const indexController = require("../controllers/indexController");

router.post("/game/:imageId/start", indexController.startGame);
router.post("/game/:gameId/guess", indexController.submitGuess);
router.post("/game/:gameId/name", indexController.saveName);

router.get("/leaderboard", indexController.getLeaderboard);

module.exports = router;
