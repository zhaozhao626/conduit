const express = require("express");
const router = express.Router();
const verifyToken = require("../../middleware/authentication");
const { commentLikeToggler } = require("../../controllers/comments");

//* Like Comment
router.post("/:slug/comments/:commentId/like", verifyToken, commentLikeToggler);
//* Unlike Comment
router.delete(
  "/:slug/comments/:commentId/like",
  verifyToken,
  commentLikeToggler,
);

module.exports = router;
