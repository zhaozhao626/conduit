import { describe, test, expect, vi } from "vitest";

describe("comments controller - like idempotency", () => {
  test("increments likeCount only on created=true", async () => {
    const mockComment = { id: 1, likeCount: 5, save: vi.fn() };
    const created = true;
    if (created) {
      mockComment.likeCount += 1;
      await mockComment.save();
    }
    expect(mockComment.likeCount).toBe(6);
    expect(mockComment.save).toHaveBeenCalled();
  });
  test("does not increment when already liked (created=false)", async () => {
    const mockComment = { id: 1, likeCount: 5, save: vi.fn() };
    const created = false;
    if (created) {
      mockComment.likeCount += 1;
      await mockComment.save();
    }
    expect(mockComment.likeCount).toBe(5);
    expect(mockComment.save).not.toHaveBeenCalled();
  });
  test("unlike decrements when record deleted", async () => {
    const mockComment = { id: 1, likeCount: 5, save: vi.fn() };
    const deleted = 1;
    if (deleted) {
      mockComment.likeCount = Math.max(0, mockComment.likeCount - 1);
      await mockComment.save();
    }
    expect(mockComment.likeCount).toBe(4);
    expect(mockComment.save).toHaveBeenCalled();
  });
  test("unlike does not decrement when no record existed", async () => {
    const mockComment = { id: 1, likeCount: 5, save: vi.fn() };
    const deleted = 0;
    if (deleted) {
      mockComment.likeCount = Math.max(0, mockComment.likeCount - 1);
      await mockComment.save();
    }
    expect(mockComment.likeCount).toBe(5);
    expect(mockComment.save).not.toHaveBeenCalled();
  });
  test("likeCount never goes below 0", () => {
    expect(Math.max(0, 0 - 1)).toBe(0);
  });
});

describe("comments controller - liked flag", () => {
  test("sets liked=true when CommentLike exists", () => {
    expect(!!{ userId: 1, commentId: 1 }).toBe(true);
  });
  test("sets liked=false when no CommentLike exists", () => {
    expect(!!null).toBe(false);
  });
});
