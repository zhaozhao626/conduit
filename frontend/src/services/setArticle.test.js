import { describe, it, expect, afterEach, vi } from "vitest";
import axios from "axios";
import setArticle from "./setArticle";

vi.mock("axios");

describe("setArticle", () => {
  const headers = { Authorization: "Token test" };

  afterEach(() => {
    vi.resetAllMocks();
  });

  it("includes coverImage and status in POST payload for new article", async () => {
    axios.mockResolvedValueOnce({ data: { article: { slug: "new-article" } } });

    await setArticle({
      body: "body",
      description: "desc",
      headers,
      slug: null,
      tagList: ["tag1"],
      title: "title",
      coverImage: "https://example.com/img.jpg",
      status: "published",
    });

    expect(axios).toHaveBeenCalledWith({
      data: {
        article: {
          title: "title",
          description: "desc",
          body: "body",
          tagList: ["tag1"],
          coverImage: "https://example.com/img.jpg",
          status: "published",
        },
      },
      headers,
      method: "POST",
      url: "api/articles",
    });
  });

  it("includes status=draft when saving as draft", async () => {
    axios.mockResolvedValueOnce({ data: { article: { slug: "draft-article" } } });

    await setArticle({
      body: "draft body",
      description: "draft desc",
      headers,
      slug: null,
      tagList: [],
      title: "draft title",
      coverImage: "",
      status: "draft",
    });

    expect(axios).toHaveBeenCalledWith(
      expect.objectContaining({
        data: {
          article: expect.objectContaining({ status: "draft" }),
        },
        method: "POST",
      }),
    );
  });

  it("uses PUT method when slug is provided", async () => {
    axios.mockResolvedValueOnce({ data: { article: { slug: "existing" } } });

    await setArticle({
      body: "body",
      description: "desc",
      headers,
      slug: "existing",
      tagList: [],
      title: "title",
      coverImage: "https://example.com/img.jpg",
      status: "published",
    });

    expect(axios).toHaveBeenCalledWith(
      expect.objectContaining({
        method: "PUT",
        url: "api/articles/existing",
      }),
    );
  });
});
