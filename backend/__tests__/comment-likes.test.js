const request = require("supertest");
const app = require("../index");
const { Article, Comment, User } = require("../models");
const { createUser, getToken, createArticle, createComment, authHeader } = require("./helpers");

describe("Comment likes", () => {
  let author, liker, authorToken, likerToken, article, comment;

  beforeEach(async () => {
    await Comment.destroy({ where: {} });
    await Article.destroy({ where: {} });
    await User.destroy({ where: {} });
    // Clean CommentLikes join table
    const { sequelize } = require("../models");
    await sequelize.query('DELETE FROM "CommentLikes"').catch(() => {});

    author = await createUser({ username: "author", email: "author@test.com" });
    liker = await createUser({ username: "liker", email: "liker@test.com" });
    authorToken = await getToken(author);
    likerToken = await getToken(liker);

    article = await createArticle(author, { slug: "comment-like-test" });
    comment = await createComment(article, author, "Nice article!");
  });

  test("AC-4: Comment has many-to-many association with User via CommentLikes", async () => {
    await comment.addUser(liker);
    const likeCount = await comment.countUsers();
    expect(likeCount).toBe(1);

    const hasUser = await comment.hasUser(liker);
    expect(hasUser).toBe(true);
  });

  test("AC-5: POST like increments likeCount, duplicate like is idempotent", async () => {
    // First like
    const res1 = await request(app)
      .post(`/api/articles/comment-like-test/comments/${comment.id}/like`)
      .set("Authorization", authHeader(likerToken));

    expect(res1.status).toBe(200);
    expect(res1.body.comment.likeCount).toBe(1);

    // Duplicate like - should not increment
    const res2 = await request(app)
      .post(`/api/articles/comment-like-test/comments/${comment.id}/like`)
      .set("Authorization", authHeader(likerToken));

    expect(res2.status).toBe(200);
    expect(res2.body.comment.likeCount).toBe(1);
  });

  test("AC-6: DELETE unlike decrements likeCount", async () => {
    // Like first
    await request(app)
      .post(`/api/articles/comment-like-test/comments/${comment.id}/like`)
      .set("Authorization", authHeader(likerToken));

    // Unlike
    const res = await request(app)
      .delete(`/api/articles/comment-like-test/comments/${comment.id}/like`)
      .set("Authorization", authHeader(likerToken));

    expect(res.status).toBe(200);
    expect(res.body.comment.likeCount).toBe(0);
  });

  test("AC-7: comment list returns likeCount and likedByMe", async () => {
    await comment.addUser(liker);

    const res = await request(app)
      .get(`/api/articles/comment-like-test/comments`)
      .set("Authorization", authHeader(likerToken));

    expect(res.status).toBe(200);
    const returnedComment = res.body.comments.find((c) => c.id === comment.id);
    expect(returnedComment.likeCount).toBe(1);
    expect(returnedComment.likedByMe).toBe(true);
  });

  test("likedByMe is false for unauthenticated users", async () => {
    await comment.addUser(liker);

    const res = await request(app).get(
      `/api/articles/comment-like-test/comments`
    );

    expect(res.status).toBe(200);
    const returnedComment = res.body.comments.find((c) => c.id === comment.id);
    expect(returnedComment.likeCount).toBe(1);
    expect(returnedComment.likedByMe).toBe(false);
  });

  test("likeCount is 0 when no likes", async () => {
    const res = await request(app)
      .get(`/api/articles/comment-like-test/comments`)
      .set("Authorization", authHeader(authorToken));

    expect(res.status).toBe(200);
    const returnedComment = res.body.comments.find((c) => c.id === comment.id);
    expect(returnedComment.likeCount).toBe(0);
    expect(returnedComment.likedByMe).toBe(false);
  });
});
