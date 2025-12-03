const express = require("express");
const router = express.Router();
const homeController = require("../controllers/homeController");
const urlController = require("../controllers/urlController");


router.get("/", homeController.index);

// create short URL
router.post("/api/shorten", urlController.shorten);

// redirect short URL
router.get("/api/:id", urlController.redirectUrl);

module.exports = router;
