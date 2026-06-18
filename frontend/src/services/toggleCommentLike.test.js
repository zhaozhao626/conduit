import { describe, it, expect, vi } from "vitest";
import axios from "axios";
import toggleCommentLike from "./toggleCommentLike";

vi.mock("axios");

describe("toggleCommentLike", () => {
  it("sends POST when not liked", async () => {
    const mockComment = { id: 1, likeCount: 1, liked: true };
    axios.mockResolvedValue({ data: { comment: mockComment } });
    const result = await toggleCommentLike({
      slug: "test-slug",
      commentId: 1,
      liked: false,
      headers: { Authorization: "Token abc" },
    });
    expect(axios).toHaveBeenCalledWith(
      expect.objectContaining({ method: "POST", url: "api/articles/test-slug/comments/1/like" }),
    );
    expect(result).toEqual(mockComment);
  });

  it("sends DELETE when already liked", async () => {
    const mockComment = { id: 1, likeCount: 0, liked: false };
    axios.mockResolvedValue({ data: { comment: mockComment } });
    const result = await toggleCommentLike({
      slug: "test-slug",
      commentId: 1,
      liked: true,
      headers: { Authorization: "Token abc" },
    });
    expect(axios).toHaveBeenCalledWith(
      expect.objectContaining({ method: "DELETE", url: "api/articles/test-slug/comments/1/like" }),
    );
    expect(result).toEqual(mockComment);
  });
});
