const {
  NotFoundError,
  UnauthorizedError,
  FieldRequiredError,
  ForbiddenError,
} = require("../helper/customErrors");
const { appendFollowers } = require("../helper/helpers");
const { Article, Comment, CommentLike, User, sequelize } = require("../models");

//? All Comments for Article
const allComments = async (req, res, next) => {
  try {
    const { loggedUser } = req;
    const { slug } = req.params;

    const article = await Article.findOne({ where: { slug: slug } });
    if (!article) throw new NotFoundError("Article");

    const comments = await article.getComments({
      include: [
        { model: User, as: "author", attributes: { exclude: ["email"] } },
      ],
    });

    for (const comment of comments) {
      await appendFollowers(loggedUser, comment);

      // Add whether the logged-in user has liked this comment
      if (loggedUser) {
        const liked = await CommentLike.findOne({
          where: { userId: loggedUser.id, commentId: comment.id },
        });
        comment.dataValues.liked = !!liked;
      } else {
        comment.dataValues.liked = false;
      }
    }

    res.json({ comments });
  } catch (error) {
    next(error);
  }
};

//* Create Comment for Article
const createComment = async (req, res, next) => {
  try {
    const { loggedUser } = req;
    if (!loggedUser) throw new UnauthorizedError();

    const { body } = req.body.comment;
    if (!body) throw new FieldRequiredError("Comment body");

    const { slug } = req.params;
    const article = await Article.findOne({ where: { slug: slug } });
    if (!article) throw new NotFoundError("Article");

    const comment = await Comment.create({
      body: body,
      articleId: article.id,
      userId: loggedUser.id,
    });

    delete loggedUser.dataValues.token;
    comment.dataValues.author = loggedUser;
    await appendFollowers(loggedUser, loggedUser);

    res.status(201).json({ comment });
  } catch (error) {
    next(error);
  }
};

//* Delete Comment for Article
const deleteComment = async (req, res, next) => {
  try {
    const { loggedUser } = req;
    if (!loggedUser) throw new UnauthorizedError();

    const { slug, commentId } = req.params;

    const comment = await Comment.findByPk(commentId);
    if (!comment) throw new NotFoundError("Comment");

    if (loggedUser.id !== comment.userId) {
      throw new ForbiddenError("comment");
    }

    await comment.destroy();

    res.json({ message: { body: ["Comment deleted successfully"] } });
  } catch (error) {
    next(error);
  }
};

//* Like Comment (idempotent)
const likeComment = async (req, res, next) => {
  try {
    const { loggedUser } = req;
    if (!loggedUser) throw new UnauthorizedError();

    const { slug, commentId } = req.params;

    const article = await Article.findOne({ where: { slug: slug } });
    if (!article) throw new NotFoundError("Article");

    const comment = await Comment.findByPk(commentId);
    if (!comment) throw new NotFoundError("Comment");

    // Idempotent: use findOrCreate to avoid duplicate likes
    const [like, created] = await CommentLike.findOrCreate({
      where: { userId: loggedUser.id, commentId: comment.id },
      defaults: { userId: loggedUser.id, commentId: comment.id },
    });

    if (created) {
      await comment.increment("likeCount", { by: 1 });
      await comment.reload();
    }

    res.json({
      comment: {
        id: comment.id,
        body: comment.body,
        likeCount: comment.likeCount,
        liked: true,
      },
    });
  } catch (error) {
    next(error);
  }
};

//* Unlike Comment (idempotent)
const unlikeComment = async (req, res, next) => {
  try {
    const { loggedUser } = req;
    if (!loggedUser) throw new UnauthorizedError();

    const { slug, commentId } = req.params;

    const article = await Article.findOne({ where: { slug: slug } });
    if (!article) throw new NotFoundError("Article");

    const comment = await Comment.findByPk(commentId);
    if (!comment) throw new NotFoundError("Comment");

    // Idempotent: destroy only if exists
    const deleted = await CommentLike.destroy({
      where: { userId: loggedUser.id, commentId: comment.id },
    });

    if (deleted) {
      await comment.decrement("likeCount", { by: 1 });
      await comment.reload();
    }

    res.json({
      comment: {
        id: comment.id,
        body: comment.body,
        likeCount: comment.likeCount,
        liked: false,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { allComments, createComment, deleteComment, likeComment, unlikeComment };
