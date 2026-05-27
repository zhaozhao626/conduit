import { describe, test, expect, vi, beforeEach } from "vitest";
import setArticle from "./setArticle";

let mockResolve;
vi.mock("axios", () => ({
  default: vi.fn(
    () =>
      new Promise((resolve) => {
        mockResolve = resolve;
      }),
  ),
}));

vi.mock("../helpers/errorHandler", () => ({
  default: vi.fn(),
}));

import axios from "axios";

beforeEach(() => {
  vi.clearAllMocks();
});

describe("setArticle", () => {
  test("defaults status to published when not specified", async () => {
    const promise = setArticle({
      title: "Test",
      description: "Desc",
      body: "Body",
      tagList: [],
      headers: {},
    });

    mockResolve({ data: { article: { slug: "test-123" } } });
    await promise;

    const sentData = axios.mock.calls[0][0].data;
    expect(sentData.article.status).toBe("published");
  });

  test("forwards status=draft when specified", async () => {
    const promise = setArticle({
      title: "",
      description: "",
      body: "",
      tagList: [],
      headers: {},
      status: "draft",
    });

    mockResolve({ data: { article: { slug: "draft-123" } } });
    await promise;

    const sentData = axios.mock.calls[0][0].data;
    expect(sentData.article.status).toBe("draft");
  });

  test("uses POST for new articles", async () => {
    const promise = setArticle({
      title: "New",
      description: "Desc",
      body: "Body",
      tagList: [],
      headers: {},
      status: "draft",
    });

    mockResolve({ data: { article: { slug: "new-123" } } });
    await promise;

    expect(axios.mock.calls[0][0].method).toBe("POST");
    expect(axios.mock.calls[0][0].url).toBe("api/articles");
  });

  test("uses PUT for existing articles (with slug)", async () => {
    const promise = setArticle({
      slug: "existing-slug",
      title: "Updated",
      description: "Desc",
      body: "Body",
      tagList: [],
      headers: {},
      status: "published",
    });

    mockResolve({ data: { article: { slug: "existing-slug" } } });
    await promise;

    expect(axios.mock.calls[0][0].method).toBe("PUT");
    expect(axios.mock.calls[0][0].url).toBe("api/articles/existing-slug");
  });

  test("returns article slug string", async () => {
    const promise = setArticle({
      title: "Test",
      description: "Desc",
      body: "Body",
      tagList: [],
      headers: {},
    });

    mockResolve({ data: { article: { slug: "test-slug-456" } } });
    const result = await promise;

    expect(result).toBe("test-slug-456");
  });
});
