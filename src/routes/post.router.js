const express = require("express");

const router = express.Router(); // buat endpoint

const { index } = require("../controllers/post.controller");

router.get("/all", index);

module.exports = router;
