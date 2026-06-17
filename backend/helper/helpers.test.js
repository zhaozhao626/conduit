const { slugify, appendCommentLikes } = require("./helpers");

describe("Slugify", () => {
  const stringsArray = [
    "  Hello World  ",
    "  Hello WORLD  ",
    " HELLO WORLD",
    "Hello World",
    "Hello_world ",
    "Hello-world",
  ];

  test.each(stringsArray)("%p", (string) => {
    expect(slugify(string)).toBe("hello-world");
  });
});

describe("appendCommentLikes", () => {
  test("sets liked=false and likeCount=0 when no loggedUser", async () => {
    const comment = {
      hasUser: vi.fn().mockResolvedValue(false),
      countUsers: vi.fn().mockResolvedValue(0),
      dataValues: {},
    };

    await appendCommentLikes(null, comment);

    expect(comment.dataValues.liked).toBe(false);
    expect(comment.dataValues.likeCount).toBe(0);
  });

  test("sets liked=true and likeCount=1 when user has liked", async () => {
    const loggedUser = { id: 1 };
    const comment = {
      hasUser: vi.fn().mockResolvedValue(true),
      countUsers: vi.fn().mockResolvedValue(1),
      dataValues: {},
    };

    await appendCommentLikes(loggedUser, comment);

    expect(comment.dataValues.liked).toBe(true);
    expect(comment.dataValues.likeCount).toBe(1);
  });

  test("sets liked=false and likeCount=3 when others have liked", async () => {
    const loggedUser = { id: 1 };
    const comment = {
      hasUser: vi.fn().mockResolvedValue(false),
      countUsers: vi.fn().mockResolvedValue(3),
      dataValues: {},
    };

    await appendCommentLikes(loggedUser, comment);

    expect(comment.dataValues.liked).toBe(false);
    expect(comment.dataValues.likeCount).toBe(3);
  });
});
