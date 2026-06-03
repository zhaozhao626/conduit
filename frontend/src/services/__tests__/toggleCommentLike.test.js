import { describe, expect, it, vi } from "vitest";
import toggleCommentLike from "../toggleCommentLike";

vi.mock("axios", () => ({
  default: {
    post: vi.fn().mockResolvedValue({}),
    delete: vi.fn().mockResolvedValue({}),
  },
}));

vi.mock("../helpers/errorHandler", () => ({
  default: vi.fn(),
}));

import axios from "axios";

describe("toggleCommentLike", () => {
  const params = {
    slug: "test-article",
    commentId: 1,
    headers: { Authorization: "Token abc" },
  };

  it("should POST when not liked", async () => {
    await toggleCommentLike({ ...params, liked: false });
    expect(axios.post).toHaveBeenCalledWith(
      "api/articles/test-article/comments/1/like",
      {},
      { headers: { Authorization: "Token abc" } },
    );
  });

  it("should DELETE when already liked", async () => {
    await toggleCommentLike({ ...params, liked: true });
    expect(axios.delete).toHaveBeenCalledWith(
      "api/articles/test-article/comments/1/like",
      { headers: { Authorization: "Token abc" } },
    );
  });
});
