const express = require("express");
const router = express.Router();
const verifyToken = require("../../middleware/authentication");
const {
  allComments,
  createComment,
  deleteComment,
  commentLikeToggler,
} = require("../../controllers/comments");

//? Like/Unlike Comment
router.post("/:slug/comments/:commentId/like", verifyToken, commentLikeToggler);
router.delete("/:slug/comments/:commentId/like", verifyToken, commentLikeToggler);

//? All Comments for Article
router.get("/:slug/comments", verifyToken, allComments);
//* Create Comment for Article
router.post("/:slug/comments", verifyToken, createComment);
//* Delete Comment for Article
router.delete("/:slug/comments/:commentId", verifyToken, deleteComment);

module.exports = router;
