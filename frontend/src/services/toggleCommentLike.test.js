import { describe, it, expect, afterEach, vi } from "vitest";
import axios from "axios";
import toggleCommentLike from "./toggleCommentLike";

vi.mock("axios");

describe("toggleCommentLike", () => {
  const slug = "test-article";
  const commentId = 1;
  const headers = { Authorization: "Token test" };

  afterEach(() => {
    vi.resetAllMocks();
  });

  it("sends POST when not yet liked", async () => {
    const updatedComment = { id: 1, body: "hi", likeCount: 1, likedByMe: true };
    axios.mockResolvedValueOnce({ data: { comment: updatedComment } });

    const result = await toggleCommentLike({ slug, commentId, liked: false, headers });

    expect(axios).toHaveBeenCalledWith({
      headers,
      method: "POST",
      url: `api/articles/${slug}/comments/${commentId}/like`,
    });
    expect(result).toEqual(updatedComment);
  });

  it("sends DELETE when already liked", async () => {
    const updatedComment = { id: 1, body: "hi", likeCount: 0, likedByMe: false };
    axios.mockResolvedValueOnce({ data: { comment: updatedComment } });

    const result = await toggleCommentLike({ slug, commentId, liked: true, headers });

    expect(axios).toHaveBeenCalledWith({
      headers,
      method: "DELETE",
      url: `api/articles/${slug}/comments/${commentId}/like`,
    });
    expect(result).toEqual(updatedComment);
  });
});
