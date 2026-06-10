import { describe, it, expect, afterEach, vi } from "vitest";
import axios from "axios";
import getArticles from "./getArticles";

vi.mock("axios");

describe("getArticles", () => {
  const headers = { Authorization: "Token test" };

  afterEach(() => {
    vi.resetAllMocks();
  });

  it("builds correct URL for drafts location", async () => {
    axios.mockResolvedValueOnce({ data: { articles: [], articlesCount: 0 } });

    await getArticles({ headers, location: "drafts", username: "alice" });

    expect(axios).toHaveBeenCalledWith({
      headers,
      url: "api/articles?author=alice&&status=draft&&limit=3&&offset=0",
    });
  });

  it("builds correct URL for profile location", async () => {
    axios.mockResolvedValueOnce({ data: { articles: [], articlesCount: 0 } });

    await getArticles({ headers, location: "profile", username: "bob" });

    expect(axios).toHaveBeenCalledWith({
      headers,
      url: "api/articles?author=bob&&limit=3&&offset=0",
    });
  });

  it("returns data from response", async () => {
    const mockData = { articles: [{ slug: "a" }], articlesCount: 1 };
    axios.mockResolvedValueOnce({ data: mockData });

    const result = await getArticles({ location: "global" });

    expect(result).toEqual(mockData);
  });
});
