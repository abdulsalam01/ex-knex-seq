// const knex = require("../models/knex");

const Post = require("../models/post");

const index = async (_req, res, _next) => {
  // const posts = await knex.select("id", "title", "content").from("posts");
  const posts = await Post.findAll();

  return res.send({
    message: "Success",
    data: posts,
  });
};

const create = async (req, res, next) => {
  const { title, content } = req.body;
  const post = await Post.create({title, content});

  return res.json(post);
}

module.exports = {
    index,
    create
}