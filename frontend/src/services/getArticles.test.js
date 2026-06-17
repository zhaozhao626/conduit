import { vi, describe, it, expect, beforeEach } from "vitest";
import axios from "axios";
import getArticles from "./getArticles";

vi.mock("axios");
vi.mock("../helpers/errorHandler", () => ({
  default: vi.fn(),
}));

describe("getArticles", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should request published articles by default (no status param)", async () => {
    axios.mockResolvedValue({ data: { articles: [], articlesCount: 0 } });

    await getArticles({
      headers: {},
      location: "global",
      page: 0,
    });

    const calledUrl = axios.mock.calls[0][0].url;
    expect(calledUrl).not.toContain("status=");
  });

  it("should pass status=draft for profile draft requests", async () => {
    axios.mockResolvedValue({ data: { articles: [], articlesCount: 0 } });

    await getArticles({
      headers: {},
      location: "profile",
      username: "testuser",
      status: "draft",
    });

    const calledUrl = axios.mock.calls[0][0].url;
    expect(calledUrl).toContain("status=draft");
    expect(calledUrl).toContain("author=testuser");
  });

  it("should not pass status param for non-profile locations", async () => {
    axios.mockResolvedValue({ data: { articles: [], articlesCount: 0 } });

    await getArticles({
      headers: {},
      location: "feed",
      status: "draft",
    });

    const calledUrl = axios.mock.calls[0][0].url;
    expect(calledUrl).not.toContain("status=");
  });

  it("should pass status=published for profile when explicitly set", async () => {
    axios.mockResolvedValue({ data: { articles: [], articlesCount: 0 } });

    await getArticles({
      headers: {},
      location: "profile",
      username: "testuser",
      status: "published",
    });

    const calledUrl = axios.mock.calls[0][0].url;
    expect(calledUrl).toContain("status=published");
  });
});
