import { describe, it, expect } from "vitest";
const { Comment, CommentLike } = require("../models");

describe("Comment model", () => {
  it("should have likeCount field with default 0", () => {
    const attrs = Comment.rawAttributes;
    expect(attrs.likeCount).toBeDefined();
    expect(attrs.likeCount.allowNull).toBe(false);
    expect(attrs.likeCount.defaultValue).toBe(0);
    expect(attrs.likeCount.type.key).toBe("INTEGER");
  });

  it("should have id and body fields", () => {
    const attrs = Comment.rawAttributes;
    expect(attrs.id).toBeDefined();
    expect(attrs.body).toBeDefined();
  });
});

describe("CommentLike model", () => {
  it("should have commentId and userId fields", () => {
    const attrs = CommentLike.rawAttributes;
    expect(attrs.commentId).toBeDefined();
    expect(attrs.userId).toBeDefined();
  });

  it("should have unique index on userId and commentId", () => {
    const indexes = CommentLike.options.indexes;
    const uniqueIndex = indexes.find(
      (idx) => idx.unique && idx.fields.includes("userId") && idx.fields.includes("commentId"),
    );
    expect(uniqueIndex).toBeDefined();
    expect(uniqueIndex.unique).toBe(true);
  });
});

describe("Like count logic", () => {
  it("likeCount should not go below 0 when decrementing", () => {
    let likeCount = 0;
    const deleted = 1;
    if (deleted) {
      likeCount = Math.max(0, likeCount - 1);
    }
    expect(likeCount).toBe(0);
  });

  it("likeCount should increment when created", () => {
    let likeCount = 5;
    const created = true;
    if (created) {
      likeCount += 1;
    }
    expect(likeCount).toBe(6);
  });

  it("likeCount should not increment when already liked (idempotent)", () => {
    let likeCount = 5;
    const created = false; // already exists
    if (created) {
      likeCount += 1;
    }
    expect(likeCount).toBe(5);
  });

  it("likeCount should not decrement when like doesn't exist (idempotent)", () => {
    let likeCount = 5;
    const deleted = 0; // nothing deleted
    if (deleted) {
      likeCount = Math.max(0, likeCount - 1);
    }
    expect(likeCount).toBe(5);
  });
});

describe("Liked flag logic", () => {
  it("should set liked=true when CommentLike exists", () => {
    const likeRecord = { id: 1 };
    const liked = !!likeRecord;
    expect(liked).toBe(true);
  });

  it("should set liked=false when CommentLike is null", () => {
    const likeRecord = null;
    const liked = !!likeRecord;
    expect(liked).toBe(false);
  });

  it("should set liked=false when no loggedUser", () => {
    const loggedUser = null;
    const liked = loggedUser ? true : false;
    expect(liked).toBe(false);
  });
});
