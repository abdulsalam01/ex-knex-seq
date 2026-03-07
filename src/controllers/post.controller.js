const knex = require("../models/knex");

const index = async (_req, res, _next) => {
  const posts = await knex.select("id", "title", "content").from("posts");

  return res.send({
    message: "Success",
    data: posts,
  });
};

module.exports = {
    index
}