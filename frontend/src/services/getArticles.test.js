import { describe, it, expect, vi } from "vitest";
import getArticles from "./getArticles";

vi.mock("axios", () => ({
  default: vi.fn(() =>
    Promise.resolve({ data: { articles: [], articlesCount: 0 } })
  ),
}));

vi.mock("../helpers/errorHandler", () => ({
  default: vi.fn(),
}));

describe("getArticles", () => {
  it("builds correct URL for drafts location", async () => {
    const axios = (await import("axios")).default;
    await getArticles({
      location: "drafts",
      username: "alice",
      limit: 5,
      page: 0,
      headers: {},
    });
    expect(axios).toHaveBeenCalledWith(
      expect.objectContaining({
        url: expect.stringContaining("status=draft"),
      })
    );
  });

  it("builds correct URL for global location without status filter", async () => {
    const axios = (await import("axios")).default;
    await getArticles({
      location: "global",
      limit: 10,
      page: 0,
      headers: {},
    });
    expect(axios).toHaveBeenCalledWith(
      expect.objectContaining({
        url: expect.not.stringContaining("status="),
      })
    );
  });

  it("builds correct URL for profile location", async () => {
    const axios = (await import("axios")).default;
    await getArticles({
      location: "profile",
      username: "bob",
      limit: 3,
      page: 1,
      headers: {},
    });
    expect(axios).toHaveBeenCalledWith(
      expect.objectContaining({
        url: expect.stringContaining("author=bob"),
      })
    );
  });
});
