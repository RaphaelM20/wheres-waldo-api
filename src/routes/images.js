const { Router } = require("express");
const router = Router();
const indexController = require("../controllers/indexController");

router.get("/images", indexController.getImages);

module.exports = router;
