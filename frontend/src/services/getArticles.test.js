import { describe, test, expect, vi, beforeEach } from "vitest";
import getArticles from "./getArticles";

vi.mock("axios", () => ({
  default: vi.fn((config) => Promise.resolve({ data: { articles: [], articlesCount: 0 } })),
}));

vi.mock("../helpers/errorHandler", () => ({
  default: vi.fn(),
}));

import axios from "axios";

beforeEach(() => {
  vi.clearAllMocks();
});

describe("getArticles", () => {
  test("global location constructs correct URL", async () => {
    await getArticles({ location: "global", limit: 10, page: 2 });
    expect(axios).toHaveBeenCalledWith(
      expect.objectContaining({ url: "api/articles?limit=10&&offset=2" }),
    );
  });

  test("profile location includes author parameter", async () => {
    await getArticles({ location: "profile", username: "john", limit: 5, page: 1 });
    expect(axios).toHaveBeenCalledWith(
      expect.objectContaining({ url: "api/articles?author=john&&limit=5&&offset=1" }),
    );
  });

  test("drafts location includes author and status=draft", async () => {
    await getArticles({ location: "drafts", username: "john", limit: 5, page: 0 });
    expect(axios).toHaveBeenCalledWith(
      expect.objectContaining({
        url: "api/articles?author=john&&status=draft&&limit=5&&offset=0",
      }),
    );
  });

  test("drafts URL always filters by draft status", async () => {
    await getArticles({ location: "drafts", username: "alice", limit: 3, page: 1 });
    const calledUrl = axios.mock.calls[0][0].url;
    expect(calledUrl).toContain("status=draft");
    expect(calledUrl).toContain("author=alice");
  });

  test("feed location constructs feed URL", async () => {
    await getArticles({ location: "feed", limit: 5, page: 0 });
    expect(axios).toHaveBeenCalledWith(
      expect.objectContaining({ url: "api/articles/feed?limit=5&&offset=0" }),
    );
  });
});
