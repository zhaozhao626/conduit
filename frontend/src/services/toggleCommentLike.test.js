import { describe, it, expect, vi } from "vitest";
import axios from "axios";
import toggleCommentLike from "./toggleCommentLike";

vi.mock("axios");

describe("toggleCommentLike", () => {
  it("sends POST when not liked", async () => {
    const mockComment = { id: 1, liked: true, likeCount: 5 };
    axios.mockResolvedValue({ data: { comment: mockComment } });

    const result = await toggleCommentLike({
      slug: "test-article",
      commentId: 1,
      liked: false,
      headers: { Authorization: "Token test" },
    });

    expect(axios).toHaveBeenCalledWith({
      method: "POST",
      url: "api/articles/test-article/comments/1/like",
      headers: { Authorization: "Token test" },
    });
    expect(result).toEqual(mockComment);
  });

  it("sends DELETE when already liked", async () => {
    const mockComment = { id: 1, liked: false, likeCount: 4 };
    axios.mockResolvedValue({ data: { comment: mockComment } });

    const result = await toggleCommentLike({
      slug: "test-article",
      commentId: 1,
      liked: true,
      headers: { Authorization: "Token test" },
    });

    expect(axios).toHaveBeenCalledWith({
      method: "DELETE",
      url: "api/articles/test-article/comments/1/like",
      headers: { Authorization: "Token test" },
    });
    expect(result).toEqual(mockComment);
  });
});
