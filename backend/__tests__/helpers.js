const { User, Article, Comment } = require("../models");
const { jwtSign } = require("../helper/jwt");
const { bcryptHash } = require("../helper/bcrypt");

const createUser = async (overrides = {}) => {
  const defaults = {
    email: `user_${Date.now()}_${Math.random().toString(36).slice(2)}@test.com`,
    username: `user_${Date.now()}_${Math.random().toString(36).slice(2)}`,
    bio: "test bio",
    image: "https://example.com/avatar.png",
    password: await bcryptHash("password123"),
  };
  return User.create({ ...defaults, ...overrides });
};

const getToken = async (user) => {
  return jwtSign({ username: user.username, email: user.email });
};

const createArticle = async (user, overrides = {}) => {
  const defaults = {
    slug: `test-article-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    title: "Test Article",
    description: "Test Description",
    body: "Test Body",
    status: "published",
  };
  const article = await Article.create({
    ...defaults,
    ...overrides,
    userId: user.id,
  });
  return article;
};

const createComment = async (article, user, body = "Test comment") => {
  return Comment.create({
    body,
    articleId: article.id,
    userId: user.id,
  });
};

const authHeader = (token) => `Bearer ${token}`;

module.exports = { createUser, getToken, createArticle, createComment, authHeader };
