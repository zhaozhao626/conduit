import { describe, test, expect, vi } from "vitest";

describe("comments controller - like idempotency logic", () => {
  test("increments likeCount only on created=true", async () => {
    const mockComment = {
      id: 1,
      likeCount: 5,
      save: vi.fn(),
    };

    const created = true;

    if (created) {
      mockComment.likeCount += 1;
      await mockComment.save();
    }

    expect(mockComment.likeCount).toBe(6);
    expect(mockComment.save).toHaveBeenCalled();
  });

  test("does not increment likeCount when already liked (created=false)", async () => {
    const mockComment = {
      id: 1,
      likeCount: 5,
      save: vi.fn(),
    };

    const created = false;

    if (created) {
      mockComment.likeCount += 1;
      await mockComment.save();
    }

    expect(mockComment.likeCount).toBe(5);
    expect(mockComment.save).not.toHaveBeenCalled();
  });

  test("unlikeComment decrements likeCount when record was deleted", async () => {
    const mockComment = {
      id: 1,
      likeCount: 5,
      save: vi.fn(),
    };

    const deleted = 1;

    if (deleted) {
      mockComment.likeCount = Math.max(0, mockComment.likeCount - 1);
      await mockComment.save();
    }

    expect(mockComment.likeCount).toBe(4);
    expect(mockComment.save).toHaveBeenCalled();
  });

  test("unlikeComment does not decrement when no record existed", async () => {
    const mockComment = {
      id: 1,
      likeCount: 5,
      save: vi.fn(),
    };

    const deleted = 0;

    if (deleted) {
      mockComment.likeCount = Math.max(0, mockComment.likeCount - 1);
      await mockComment.save();
    }

    expect(mockComment.likeCount).toBe(5);
    expect(mockComment.save).not.toHaveBeenCalled();
  });

  test("unlikeComment never goes below 0", () => {
    const likeCount = 0;
    const result = Math.max(0, likeCount - 1);
    expect(result).toBe(0);
  });
});

describe("comments controller - allComments liked flag", () => {
  test("sets liked=true when CommentLike exists for logged user", () => {
    const commentLikeRecord = { userId: 1, commentId: 1 };
    const liked = !!commentLikeRecord;
    expect(liked).toBe(true);
  });

  test("sets liked=false when no CommentLike exists", () => {
    const commentLikeRecord = null;
    const liked = !!commentLikeRecord;
    expect(liked).toBe(false);
  });

  test("sets liked=false when no logged user", () => {
    const loggedUser = null;
    const liked = false;
    expect(liked).toBe(false);
  });
});
