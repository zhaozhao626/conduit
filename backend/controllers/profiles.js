const { UnauthorizedError, NotFoundError } = require("../helper/customErrors");
const { appendFollowers } = require("../helper/helpers");
const { Article, Tag, User } = require("../models");

//? Profile
const getProfile = async (req, res, next) => {
  try {
    const { loggedUser } = req;
    const { username } = req.params;

    const profile = await User.findOne({
      where: { username: username },
      attributes: { exclude: "email" },
    });
    if (!profile) throw new NotFoundError("User profile");

    await appendFollowers(loggedUser, profile);

    res.json({ profile });
  } catch (error) {
    next(error);
  }
};

//* Follow/Unfollow Profile
const followToggler = async (req, res, next) => {
  try {
    const { loggedUser } = req;
    if (!loggedUser) throw new UnauthorizedError();

    const { username } = req.params;

    const profile = await User.findOne({
      where: { username: username },
      attributes: { exclude: "email" },
    });
    if (!profile) throw new NotFoundError("User profile");

    if (req.method === "POST") {
      await profile.addFollower(loggedUser);
    } else if (req.method === "DELETE") {
      await profile.removeFollower(loggedUser);
    }

    await appendFollowers(loggedUser, profile);

    res.json({ profile });
  } catch (error) {
    next(error);
  }
};

//? Draft Articles for a user (own drafts only)
const draftArticles = async (req, res, next) => {
  try {
    const { loggedUser } = req;
    if (!loggedUser) throw new UnauthorizedError();

    const { username } = req.params;

    // Only allow viewing own drafts
    if (loggedUser.username !== username) {
      throw new UnauthorizedError();
    }

    const { limit = 3, offset = 0 } = req.query;

    const articles = await Article.findAndCountAll({
      where: { status: "draft", userId: loggedUser.id },
      include: [
        { model: Tag, as: "tagList", attributes: ["name"] },
        { model: User, as: "author", attributes: { exclude: ["email"] } },
      ],
      limit: parseInt(limit),
      offset: offset * limit,
      order: [["createdAt", "DESC"]],
    });

    for (const article of articles.rows) {
      const articleTags = await article.getTagList();
      const tagList = articleTags.map((tag) => tag.name);
      article.dataValues.tagList = tagList;

      await appendFollowers(loggedUser, article);

      const favorited = await article.hasUser(loggedUser);
      article.dataValues.favorited = favorited;
      const favoritesCount = await article.countUsers();
      article.dataValues.favoritesCount = favoritesCount;
      delete article.dataValues.Favorites;
    }

    res.json({ articles: articles.rows, articlesCount: articles.count });
  } catch (error) {
    next(error);
  }
};

module.exports = { getProfile, followToggler, draftArticles };
