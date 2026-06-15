import { describe, it, expect, vi } from "vitest";
import toggleCommentLike from "./toggleCommentLike";

vi.mock("axios", () => ({
  default: vi.fn((config) => {
    if (config.method === "POST") {
      return Promise.resolve({ data: { comment: { id: 1, likeCount: 1, likedByMe: true } } });
    }
    return Promise.resolve({ data: { comment: { id: 1, likeCount: 0, likedByMe: false } } });
  }),
}));

vi.mock("../helpers/errorHandler", () => ({
  default: vi.fn(),
}));

describe("toggleCommentLike", () => {
  it("sends POST when not yet liked", async () => {
    const axios = (await import("axios")).default;
    await toggleCommentLike({ slug: "test", commentId: 1, liked: false, headers: {} });
    expect(axios).toHaveBeenCalledWith(
      expect.objectContaining({ method: "POST" })
    );
  });

  it("sends DELETE when already liked", async () => {
    const axios = (await import("axios")).default;
    await toggleCommentLike({ slug: "test", commentId: 1, liked: true, headers: {} });
    expect(axios).toHaveBeenCalledWith(
      expect.objectContaining({ method: "DELETE" })
    );
  });
});
