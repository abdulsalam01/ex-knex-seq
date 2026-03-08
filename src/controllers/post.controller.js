const bcrypt = require("bcryptjs");
const knex = require("../models/knex");
const postModel = require("../models/post");

const create = async (req, res, next) => {
  const { title, content } = req.body;

  if (title === undefined) {
    return res.status(400).send({
      message: "Title is required"
    });
  }

  if (content === undefined) {
    return res.status(400).send({
      message: "Content is required"
    });
  }

  const post = await postModel.create({
    title: title,
    content: content
  })

  return res.send({
    message: "Success",
    data: post
  });
}


const index = async (_req, res, _next) => {
  const posts = await knex.select("id", "title", "content").from("posts");

  return res.send({
    message: "Success",
    data: posts,
  });
};

const getById = async (req, res, _next) => {
  const { id } = req.params;
  const post = await knex.select("*").from("posts").where({ id: id }).first();

  return res.send({
    message: "Success",
    data: post,
  });
}

const encryptPassword = async (req, res, next) => {
  const { password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);

  return res.send({
    message: "Success",
    data: hashedPassword
  });
}

module.exports = {
    index,
    getById,
    create,
    encryptPassword
}