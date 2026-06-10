import { it, expect, describe, vi } from "vitest";

vi.mock("axios", () => ({
  default: vi.fn(),
}));

vi.mock("../helpers/errorHandler", () => ({
  default: vi.fn(),
}));

import axios from "axios";
import setArticle from "./setArticle";

describe("setArticle", () => {
  it("should include coverImage in the request body for POST", async () => {
    axios.mockResolvedValue({
      data: { article: { slug: "test-article" } },
    });

    await setArticle({
      title: "Test Article",
      description: "A description",
      body: "Article body",
      tagList: ["tag1"],
      coverImage: "https://example.com/cover.jpg",
      headers: {},
    });

    expect(axios).toHaveBeenCalledWith(
      expect.objectContaining({
        data: {
          article: {
            title: "Test Article",
            description: "A description",
            body: "Article body",
            tagList: ["tag1"],
            coverImage: "https://example.com/cover.jpg",
          },
        },
        method: "POST",
      }),
    );
  });

  it("should include coverImage in the request body for PUT", async () => {
    axios.mockResolvedValue({
      data: { article: { slug: "test-article" } },
    });

    await setArticle({
      title: "Test Article",
      description: "A description",
      body: "Article body",
      tagList: ["tag1"],
      coverImage: "https://example.com/new-cover.jpg",
      headers: {},
      slug: "test-article",
    });

    expect(axios).toHaveBeenCalledWith(
      expect.objectContaining({
        data: {
          article: {
            title: "Test Article",
            description: "A description",
            body: "Article body",
            tagList: ["tag1"],
            coverImage: "https://example.com/new-cover.jpg",
          },
        },
        method: "PUT",
      }),
    );
  });

  it("should include empty coverImage when not provided", async () => {
    axios.mockResolvedValue({
      data: { article: { slug: "test-article" } },
    });

    await setArticle({
      title: "Test Article",
      description: "A description",
      body: "Article body",
      tagList: ["tag1"],
      headers: {},
    });

    expect(axios).toHaveBeenCalledWith(
      expect.objectContaining({
        data: {
          article: {
            title: "Test Article",
            description: "A description",
            body: "Article body",
            tagList: ["tag1"],
            coverImage: undefined,
          },
        },
        method: "POST",
      }),
    );
  });
});
