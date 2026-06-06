describe("article sourceUrl controller behavior", () => {
  let Article;
  let Tag;
  let createArticle;
  let updateArticle;

  const loggedUser = () => ({
    id: 7,
    username: "author",
    dataValues: { token: "secret" },
  });

  const response = () => {
    const res = {
      json: vi.fn(),
      status: vi.fn(() => res),
    };
    return res;
  };

  beforeEach(() => {
    vi.resetModules();

    Article = {
      create: vi.fn(),
      findOne: vi.fn(),
    };
    Tag = {
      create: vi.fn(),
      findByPk: vi.fn(),
    };

    const modelsPath = require.resolve("../models");
    const helpersPath = require.resolve("../helper/helpers");
    const controllerPath = require.resolve("./articles");

    delete require.cache[modelsPath];
    delete require.cache[helpersPath];
    delete require.cache[controllerPath];

    require.cache[modelsPath] = {
      exports: { Article, Tag, User: {} },
      filename: modelsPath,
      id: modelsPath,
      loaded: true,
    };
    require.cache[helpersPath] = {
      exports: {
      appendFavorites: vi.fn().mockResolvedValue(),
      appendFollowers: vi.fn().mockResolvedValue(),
      appendTagList: vi.fn(),
      slugify: vi.fn((title) => title.toLowerCase().replaceAll(" ", "-")),
      },
      filename: helpersPath,
      id: helpersPath,
      loaded: true,
    };

    ({ createArticle, updateArticle } = require("./articles"));
  });

  afterEach(() => {
    delete require.cache[require.resolve("../models")];
    delete require.cache[require.resolve("../helper/helpers")];
    delete require.cache[require.resolve("./articles")];
  });

  test("createArticle trims and persists sourceUrl", async () => {
    const article = {
      addTagList: vi.fn(),
      dataValues: {},
      setAuthor: vi.fn(),
    };
    Article.findOne.mockResolvedValue(null);
    Article.create.mockResolvedValue(article);

    const req = {
      body: {
        article: {
          body: "Article body",
          description: "Description",
          sourceUrl: "  https://example.com/source  ",
          tagList: [],
          title: "Article Title",
        },
      },
      loggedUser: loggedUser(),
    };
    const res = response();
    const next = vi.fn();

    await createArticle(req, res, next);

    expect(Article.create).toHaveBeenCalledWith(
      expect.objectContaining({
        sourceUrl: "https://example.com/source",
      }),
    );
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({ article });
    expect(next).not.toHaveBeenCalled();
  });

  test("createArticle normalizes a blank sourceUrl to null", async () => {
    Article.findOne.mockResolvedValue(null);
    Article.create.mockResolvedValue({
      addTagList: vi.fn(),
      dataValues: {},
      setAuthor: vi.fn(),
    });

    await createArticle(
      {
        body: {
          article: {
            body: "Article body",
            description: "Description",
            sourceUrl: "   ",
            tagList: [],
            title: "Article Title",
          },
        },
        loggedUser: loggedUser(),
      },
      response(),
      vi.fn(),
    );

    expect(Article.create).toHaveBeenCalledWith(
      expect.objectContaining({ sourceUrl: null }),
    );
  });

  test("updateArticle updates and clears sourceUrl only when submitted", async () => {
    const article = {
      author: { id: 7 },
      body: "Old body",
      description: "Old description",
      save: vi.fn().mockResolvedValue(),
      sourceUrl: "https://old.example/source",
      tagList: [],
      title: "Old title",
    };
    Article.findOne.mockResolvedValue(article);

    const res = response();
    const next = vi.fn();

    await updateArticle(
      {
        body: { article: { sourceUrl: "https://new.example/source" } },
        loggedUser: loggedUser(),
        params: { slug: "old-title" },
      },
      res,
      next,
    );

    expect(article.sourceUrl).toBe("https://new.example/source");
    expect(article.save).toHaveBeenCalledTimes(1);

    await updateArticle(
      {
        body: { article: { sourceUrl: "" } },
        loggedUser: loggedUser(),
        params: { slug: "old-title" },
      },
      response(),
      next,
    );

    expect(article.sourceUrl).toBeNull();

    article.sourceUrl = "https://kept.example/source";
    await updateArticle(
      {
        body: { article: { description: "Description only" } },
        loggedUser: loggedUser(),
        params: { slug: "old-title" },
      },
      response(),
      next,
    );

    expect(article.sourceUrl).toBe("https://kept.example/source");
    expect(next).not.toHaveBeenCalled();
  });
});
