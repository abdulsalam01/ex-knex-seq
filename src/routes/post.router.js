const express = require("express");

const router = express.Router(); // buat endpoint

const { index, create } = require("../controllers/post.controller");

router.get("/all", index);
router.post("/", create);

module.exports = router;
