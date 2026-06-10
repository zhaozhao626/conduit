const {
  NotFoundError,
  UnauthorizedError,
  FieldRequiredError,
  ForbiddenError,
} = require("../helper/customErrors");
const { appendFollowers } = require("../helper/helpers");
const { Article, Comment, CommentLike, User } = require("../models");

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
      // Add liked flag for logged user
      if (loggedUser) {
        const like = await CommentLike.findOne({
          where: { userId: loggedUser.id, commentId: comment.id },
        });
        comment.dataValues.liked = !!like;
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

    const [like, created] = await CommentLike.findOrCreate({
      where: { userId: loggedUser.id, commentId: comment.id },
    });

    if (created) {
      comment.likeCount += 1;
      await comment.save();
    }

    // Reload comment with author for response
    const updatedComment = await Comment.findByPk(commentId, {
      include: [
        { model: User, as: "author", attributes: { exclude: ["email"] } },
      ],
    });
    await appendFollowers(loggedUser, updatedComment);
    updatedComment.dataValues.liked = true;

    res.json({ comment: updatedComment });
  } catch (error) {
    next(error);
  }
};

//* Unlike Comment
const unlikeComment = async (req, res, next) => {
  try {
    const { loggedUser } = req;
    if (!loggedUser) throw new UnauthorizedError();

    const { slug, commentId } = req.params;

    const article = await Article.findOne({ where: { slug: slug } });
    if (!article) throw new NotFoundError("Article");

    const comment = await Comment.findByPk(commentId);
    if (!comment) throw new NotFoundError("Comment");

    const deleted = await CommentLike.destroy({
      where: { userId: loggedUser.id, commentId: comment.id },
    });

    if (deleted) {
      comment.likeCount = Math.max(0, comment.likeCount - 1);
      await comment.save();
    }

    // Reload comment with author for response
    const updatedComment = await Comment.findByPk(commentId, {
      include: [
        { model: User, as: "author", attributes: { exclude: ["email"] } },
      ],
    });
    await appendFollowers(loggedUser, updatedComment);
    updatedComment.dataValues.liked = false;

    res.json({ comment: updatedComment });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  allComments,
  createComment,
  deleteComment,
  likeComment,
  unlikeComment,
};
