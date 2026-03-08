const express = require("express");

const router = express.Router(); // buat endpoint

const { index, getById, create, encryptPassword } = require("../controllers/post.controller");

router.get("/all", index);
router.get("/:id", getById);
router.post("/", create);
router.post("/encrypt-password", encryptPassword);

module.exports = router;
