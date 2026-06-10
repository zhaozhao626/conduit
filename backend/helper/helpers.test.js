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
  const makeComment = (liked, likeCount) => ({
    dataValues: {},
    hasUser: () => Promise.resolve(liked),
    countUsers: () => Promise.resolve(likeCount),
  });

  test("logged-in user who liked → liked=true, likeCount=1", async () => {
    const comment = makeComment(true, 1);
    const user = { id: 1 };

    await appendCommentLikes(user, comment);

    expect(comment.dataValues.liked).toBe(true);
    expect(comment.dataValues.likeCount).toBe(1);
  });

  test("logged-in user who has not liked → liked=false, likeCount=0", async () => {
    const comment = makeComment(false, 0);
    const user = { id: 1 };

    await appendCommentLikes(user, comment);

    expect(comment.dataValues.liked).toBe(false);
    expect(comment.dataValues.likeCount).toBe(0);
  });

  test("no logged user → liked=false, likeCount from DB", async () => {
    const comment = makeComment(false, 5);
    const user = null;

    await appendCommentLikes(user, comment);

    expect(comment.dataValues.liked).toBe(false);
    expect(comment.dataValues.likeCount).toBe(5);
  });

  test("idempotent: calling twice with same user yields same likeCount", async () => {
    const comment = makeComment(true, 3);
    const user = { id: 1 };

    await appendCommentLikes(user, comment);
    const firstLiked = comment.dataValues.liked;
    const firstCount = comment.dataValues.likeCount;

    await appendCommentLikes(user, comment);

    expect(comment.dataValues.liked).toBe(firstLiked);
    expect(comment.dataValues.likeCount).toBe(firstCount);
  });
});
