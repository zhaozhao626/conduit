const request = require("supertest");
const app = require("../index");
const { Article } = require("../models");
const { createUser, getToken, authHeader } = require("./helpers");

describe("Article coverImage field", () => {
  let user, token;

  beforeEach(async () => {
    await Article.destroy({ where: {} });
    const { User } = require("../models");
    await User.destroy({ where: {} });

    user = await createUser();
    token = await getToken(user);
  });

  test("AC-1: Article model accepts coverImage", async () => {
    const res = await request(app)
      .post("/api/articles")
      .set("Authorization", authHeader(token))
      .send({
        article: {
          title: "Cover Test",
          description: "desc",
          body: "body",
          tagList: [],
          coverImage: "https://example.com/cover.jpg",
        },
      });

    expect(res.status).toBe(201);
    expect(res.body.article.coverImage).toBe("https://example.com/cover.jpg");
  });

  test("coverImage defaults to null", async () => {
    const res = await request(app)
      .post("/api/articles")
      .set("Authorization", authHeader(token))
      .send({
        article: {
          title: "No Cover",
          description: "desc",
          body: "body",
          tagList: [],
        },
      });

    expect(res.status).toBe(201);
    expect(res.body.article.coverImage).toBeNull();
  });

  test("singleArticle returns coverImage", async () => {
    await request(app)
      .post("/api/articles")
      .set("Authorization", authHeader(token))
      .send({
        article: {
          title: "Cover Get",
          description: "desc",
          body: "body",
          tagList: [],
          coverImage: "https://example.com/img.png",
        },
      });

    const res = await request(app)
      .get("/api/articles/cover-get")
      .set("Authorization", authHeader(token));

    expect(res.status).toBe(200);
    expect(res.body.article.coverImage).toBe("https://example.com/img.png");
  });

  test("updateArticle can update coverImage", async () => {
    await request(app)
      .post("/api/articles")
      .set("Authorization", authHeader(token))
      .send({
        article: {
          title: "Update Cover",
          description: "desc",
          body: "body",
          tagList: [],
          coverImage: "https://example.com/old.jpg",
        },
      });

    const res = await request(app)
      .put("/api/articles/update-cover")
      .set("Authorization", authHeader(token))
      .send({
        article: {
          coverImage: "https://example.com/new.jpg",
        },
      });

    expect(res.status).toBe(200);
    expect(res.body.article.coverImage).toBe("https://example.com/new.jpg");
  });
});
