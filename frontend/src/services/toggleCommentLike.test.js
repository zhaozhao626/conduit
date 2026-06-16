import { describe, test, expect, vi, beforeEach } from "vitest";

vi.mock("axios");
import axios from "axios";
import toggleCommentLike from "./toggleCommentLike";

describe("toggleCommentLike", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("sends POST when not liked", async () => {
    const mockComment = { id: 1, liked: true, likeCount: 1 };
    axios.mockResolvedValue({ data: { comment: mockComment } });

    const result = await toggleCommentLike({
      slug: "test-slug",
      commentId: 1,
      liked: false,
      headers: { Authorization: "Token xxx" },
    });

    expect(axios).toHaveBeenCalledWith({
      method: "POST",
      url: "api/articles/test-slug/comments/1/like",
      headers: { Authorization: "Token xxx" },
    });
    expect(result).toEqual(mockComment);
  });

  test("sends DELETE when already liked", async () => {
    const mockComment = { id: 1, liked: false, likeCount: 0 };
    axios.mockResolvedValue({ data: { comment: mockComment } });

    const result = await toggleCommentLike({
      slug: "test-slug",
      commentId: 1,
      liked: true,
      headers: { Authorization: "Token xxx" },
    });

    expect(axios).toHaveBeenCalledWith({
      method: "DELETE",
      url: "api/articles/test-slug/comments/1/like",
      headers: { Authorization: "Token xxx" },
    });
    expect(result).toEqual(mockComment);
  });
});
