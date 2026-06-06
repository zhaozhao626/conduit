const path = require("path");

const controllerPath = path.resolve(__dirname, "articles.js");
const modelsPath = path.resolve(__dirname, "../models/index.js");
const helpersPath = path.resolve(__dirname, "../helper/helpers.js");

function loadController({ article }) {
  const Article = {
    create: vi.fn().mockResolvedValue(article),
    findOne: vi.fn().mockResolvedValue(null),
  };
  const Tag = {
    create: vi.fn(),
    findByPk: vi.fn(),
  };
  const User = {};

  delete require.cache[controllerPath];
  require.cache[modelsPath] = { exports: { Article, Tag, User } };
  require.cache[helpersPath] = {
    exports: {
      appendFavorites: vi.fn().mockResolvedValue(undefined),
      appendFollowers: vi.fn().mockResolvedValue(undefined),
      appendTagList: vi.fn(),
      slugify: (value) => value.toLowerCase().replace(/\W|_/g, "-"),
    },
  };

  return { controller: require("./articles"), Article };
}

function createResponse() {
  const res = {
    json: vi.fn(),
    status: vi.fn(),
  };
  res.status.mockReturnValue(res);
  return res;
}

function createLoggedUser(overrides = {}) {
  return {
    id: 1,
    dataValues: { token: "secret" },
    countFollowers: vi.fn().mockResolvedValue(0),
    hasFollower: vi.fn().mockResolvedValue(false),
    ...overrides,
  };
}

describe("articles controller coverImage handling", () => {
  afterEach(() => {
    delete require.cache[controllerPath];
    delete require.cache[modelsPath];
    delete require.cache[helpersPath];
  });

  test("createArticle persists optional coverImage from the request body", async () => {
    const article = {
      addTagList: vi.fn(),
      dataValues: {},
      setAuthor: vi.fn(),
      countUsers: vi.fn().mockResolvedValue(0),
      hasUser: vi.fn().mockResolvedValue(false),
    };
    const { controller, Article } = loadController({ article });
    const req = {
      loggedUser: createLoggedUser(),
      body: {
        article: {
          title: "Cover title",
          description: "Description",
          body: "Body",
          tagList: [],
          coverImage: "https://example.com/cover.png",
        },
      },
    };
    const res = createResponse();

    await controller.createArticle(req, res, vi.fn());

    expect(Article.create).toHaveBeenCalledWith(
      expect.objectContaining({
        coverImage: "https://example.com/cover.png",
      }),
    );
    expect(res.status).toHaveBeenCalledWith(201);
  });

  test("updateArticle clears coverImage when the field is explicitly empty", async () => {
    const article = {
      author: { id: 1 },
      coverImage: "https://example.com/old.png",
      dataValues: {},
      save: vi.fn().mockResolvedValue(undefined),
      countUsers: vi.fn().mockResolvedValue(0),
      getAuthor: vi.fn(),
      hasUser: vi.fn().mockResolvedValue(false),
      tagList: [],
    };
    const { controller, Article } = loadController({ article });
    Article.findOne.mockResolvedValue(article);
    const req = {
      loggedUser: createLoggedUser(),
      params: { slug: "cover-title" },
      body: { article: { coverImage: "" } },
    };
    const res = createResponse();

    await controller.updateArticle(req, res, vi.fn());

    expect(article.coverImage).toBeNull();
    expect(article.save).toHaveBeenCalled();
    expect(res.json).toHaveBeenCalledWith({ article });
  });
});

describe("articles controller readingTimeMinutes handling", () => {
  afterEach(() => {
    delete require.cache[controllerPath];
    delete require.cache[modelsPath];
    delete require.cache[helpersPath];
  });

  test("createArticle calculates readingTimeMinutes from the request body", async () => {
    const article = {
      addTagList: vi.fn(),
      dataValues: {},
      setAuthor: vi.fn(),
      countUsers: vi.fn().mockResolvedValue(0),
      hasUser: vi.fn().mockResolvedValue(false),
    };
    const { controller, Article } = loadController({ article });
    const req = {
      loggedUser: createLoggedUser(),
      body: {
        article: {
          title: "Reading time title",
          description: "Description",
          body: Array.from({ length: 201 }, (_, index) => `word${index}`).join(" "),
          tagList: [],
        },
      },
    };
    const res = createResponse();

    await controller.createArticle(req, res, vi.fn());

    expect(Article.create).toHaveBeenCalledWith(
      expect.objectContaining({
        readingTimeMinutes: 2,
      }),
    );
    expect(res.status).toHaveBeenCalledWith(201);
  });

  test("updateArticle recalculates readingTimeMinutes when body changes", async () => {
    const article = {
      author: { id: 1 },
      body: "Old body",
      dataValues: {},
      readingTimeMinutes: 1,
      save: vi.fn().mockResolvedValue(undefined),
      countUsers: vi.fn().mockResolvedValue(0),
      getAuthor: vi.fn(),
      hasUser: vi.fn().mockResolvedValue(false),
      tagList: [],
    };
    const { controller, Article } = loadController({ article });
    Article.findOne.mockResolvedValue(article);
    const req = {
      loggedUser: createLoggedUser(),
      params: { slug: "reading-time-title" },
      body: {
        article: {
          body: Array.from({ length: 401 }, (_, index) => `word${index}`).join(" "),
        },
      },
    };
    const res = createResponse();

    await controller.updateArticle(req, res, vi.fn());

    expect(article.readingTimeMinutes).toBe(3);
    expect(article.save).toHaveBeenCalled();
    expect(res.json).toHaveBeenCalledWith({ article });
  });

  test("updateArticle keeps readingTimeMinutes when body is omitted", async () => {
    const article = {
      author: { id: 1 },
      dataValues: {},
      readingTimeMinutes: 4,
      save: vi.fn().mockResolvedValue(undefined),
      countUsers: vi.fn().mockResolvedValue(0),
      getAuthor: vi.fn(),
      hasUser: vi.fn().mockResolvedValue(false),
      tagList: [],
    };
    const { controller, Article } = loadController({ article });
    Article.findOne.mockResolvedValue(article);
    const req = {
      loggedUser: createLoggedUser(),
      params: { slug: "reading-time-title" },
      body: { article: { description: "Updated description" } },
    };
    const res = createResponse();

    await controller.updateArticle(req, res, vi.fn());

    expect(article.readingTimeMinutes).toBe(4);
    expect(article.save).toHaveBeenCalled();
    expect(res.json).toHaveBeenCalledWith({ article });
  });
});
