const { Router } = require("express");
const router = Router();
const indexController = require("../controllers/indexController");

router.get("/game/:id", indexController.gameStart);

router.post("/game/check", indexController.checkCoordinate);
router.post("/game/:id/start", indexController.gameStartTimer);
router.post("/game/:gameId/end", indexController.gameEndTimer);
router.post("/game/:gameId/name", indexController.saveName)

router.get("/leaderboard", indexController.getLeaderboard);

module.exports = router;
