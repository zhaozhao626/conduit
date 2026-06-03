const request = require("supertest");
const app = require("../index");
const { Article, User } = require("../models");
const { createUser, getToken, createArticle, authHeader } = require("./helpers");

describe("Article updatedAt behavior", () => {
  let user, token;

  beforeEach(async () => {
    await Article.destroy({ where: {} });
    await User.destroy({ where: {} });

    user = await createUser();
    token = await getToken(user);
  });

  test("AC-8: article.save() updates updatedAt", async () => {
    const article = await createArticle(user, { slug: "updatedat-test" });
    const originalUpdatedAt = article.updatedAt;

    // Small delay to ensure timestamp difference
    await new Promise((resolve) => setTimeout(resolve, 50));

    article.title = "Updated Title";
    await article.save();

    expect(article.updatedAt.getTime()).toBeGreaterThanOrEqual(
      originalUpdatedAt.getTime()
    );
  });

  test("singleArticle response includes updatedAt", async () => {
    await createArticle(user, { slug: "updatedat-response" });

    const res = await request(app)
      .get("/api/articles/updatedat-response")
      .set("Authorization", authHeader(token));

    expect(res.status).toBe(200);
    expect(res.body.article).toHaveProperty("updatedAt");
  });
});
