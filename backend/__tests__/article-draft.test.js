const request = require("supertest");
const app = require("../index");
const { Article, User } = require("../models");
const { createUser, getToken, createArticle, authHeader } = require("./helpers");

describe("Article status field and draft filtering", () => {
  let user, token;

  beforeEach(async () => {
    await Article.destroy({ where: {} });
    await User.destroy({ where: {} });

    user = await createUser();
    token = await getToken(user);
  });

  test("AC-1: Article model has status with default 'published'", async () => {
    const res = await request(app)
      .post("/api/articles")
      .set("Authorization", authHeader(token))
      .send({
        article: {
          title: "Default Status",
          description: "desc",
          body: "body",
          tagList: [],
        },
      });

    expect(res.status).toBe(201);
    expect(res.body.article.status).toBe("published");
  });

  test("AC-2: createArticle supports status='draft'", async () => {
    const res = await request(app)
      .post("/api/articles")
      .set("Authorization", authHeader(token))
      .send({
        article: {
          title: "Draft Article",
          description: "desc",
          body: "body",
          tagList: [],
          status: "draft",
        },
      });

    expect(res.status).toBe(201);
    expect(res.body.article.status).toBe("draft");
  });

  test("AC-3: allArticles defaults to status='published' only", async () => {
    await createArticle(user, { title: "Published One", slug: "published-one", status: "published" });
    await createArticle(user, { title: "Draft One", slug: "draft-one", status: "draft" });

    const res = await request(app)
      .get("/api/articles")
      .set("Authorization", authHeader(token));

    expect(res.status).toBe(200);
    const slugs = res.body.articles.map((a) => a.slug);
    expect(slugs).toContain("published-one");
    expect(slugs).not.toContain("draft-one");
  });

  test("updateArticle can change status to 'draft'", async () => {
    await request(app)
      .post("/api/articles")
      .set("Authorization", authHeader(token))
      .send({
        article: {
          title: "To Draft",
          description: "desc",
          body: "body",
          tagList: [],
        },
      });

    const res = await request(app)
      .put("/api/articles/to-draft")
      .set("Authorization", authHeader(token))
      .send({
        article: { status: "draft" },
      });

    expect(res.status).toBe(200);
    expect(res.body.article.status).toBe("draft");
  });

  test("allArticles can include drafts when status query param provided", async () => {
    await createArticle(user, { title: "Published Only", slug: "published-only", status: "published" });
    await createArticle(user, { title: "Draft Only", slug: "draft-only", status: "draft" });

    const res = await request(app)
      .get("/api/articles?status=draft")
      .set("Authorization", authHeader(token));

    expect(res.status).toBe(200);
    const slugs = res.body.articles.map((a) => a.slug);
    expect(slugs).toContain("draft-only");
  });
});
