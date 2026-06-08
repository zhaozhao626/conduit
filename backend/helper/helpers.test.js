import { vi } from 'vitest';
const { slugify } = require("./helpers");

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
  const { appendCommentLikes } = require("./helpers");

  test("sets liked=false and likeCount=0 when no loggedUser", async () => {
    const comment = {
      dataValues: {},
      hasUser: vi.fn().mockResolvedValue(false),
      countUsers: vi.fn().mockResolvedValue(0),
    };
    await appendCommentLikes(null, comment);
    expect(comment.dataValues.liked).toBe(false);
    expect(comment.dataValues.likeCount).toBe(0);
  });

  test("sets liked=true and likeCount=1 when user has liked", async () => {
    const comment = {
      dataValues: {},
      hasUser: vi.fn().mockResolvedValue(true),
      countUsers: vi.fn().mockResolvedValue(1),
    };
    const loggedUser = { id: 1 };
    await appendCommentLikes(loggedUser, comment);
    expect(comment.hasUser).toHaveBeenCalledWith(loggedUser);
    expect(comment.dataValues.liked).toBe(true);
    expect(comment.dataValues.likeCount).toBe(1);
  });

  test("sets liked=false and likeCount=3 when user has not liked but 3 total likes", async () => {
    const comment = {
      dataValues: {},
      hasUser: vi.fn().mockResolvedValue(false),
      countUsers: vi.fn().mockResolvedValue(3),
    };
    const loggedUser = { id: 2 };
    await appendCommentLikes(loggedUser, comment);
    expect(comment.dataValues.liked).toBe(false);
    expect(comment.dataValues.likeCount).toBe(3);
  });

  test("幂等验证：重复点赞不增加 likeCount", async () => {
    const comment = {
      dataValues: {},
      hasUser: vi.fn().mockResolvedValue(true),
      countUsers: vi.fn().mockResolvedValue(1),
    };
    const loggedUser = { id: 1 };
    await appendCommentLikes(loggedUser, comment);
    await appendCommentLikes(loggedUser, comment);
    expect(comment.dataValues.likeCount).toBe(1);
    expect(comment.dataValues.liked).toBe(true);
  });

  test("幂等验证：重复取消不使 likeCount 变为负数", async () => {
    const comment = {
      dataValues: {},
      hasUser: vi.fn().mockResolvedValue(false),
      countUsers: vi.fn().mockResolvedValue(0),
    };
    const loggedUser = { id: 2 };
    await appendCommentLikes(loggedUser, comment);
    await appendCommentLikes(loggedUser, comment);
    expect(comment.dataValues.likeCount).toBe(0);
    expect(comment.dataValues.liked).toBe(false);
  });
});
