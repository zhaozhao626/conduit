import { describe, it, expect, vi } from "vitest";
import setArticle from "./setArticle";

vi.mock("axios", () => ({
  default: vi.fn(() =>
    Promise.resolve({ data: { article: { slug: "test-article" } } })
  ),
}));

vi.mock("../helpers/errorHandler", () => ({
  default: vi.fn(),
}));

describe("setArticle", () => {
  it("includes coverImage and status in POST payload for new article", async () => {
    const axios = (await import("axios")).default;
    await setArticle({
      title: "Test",
      description: "Desc",
      body: "Body",
      tagList: [],
      coverImage: "https://example.com/img.jpg",
      status: "published",
      headers: {},
    });
    expect(axios).toHaveBeenCalledWith(
      expect.objectContaining({
        method: "POST",
        data: {
          article: {
            title: "Test",
            description: "Desc",
            body: "Body",
            tagList: [],
            coverImage: "https://example.com/img.jpg",
            status: "published",
          },
        },
      })
    );
  });

  it("includes status=draft when saving as draft", async () => {
    const axios = (await import("axios")).default;
    await setArticle({
      title: "Draft",
      description: "Desc",
      body: "Body",
      tagList: [],
      coverImage: "",
      status: "draft",
      headers: {},
    });
    expect(axios).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          article: expect.objectContaining({ status: "draft" }),
        }),
      })
    );
  });

  it("uses PUT method when slug is provided", async () => {
    const axios = (await import("axios")).default;
    await setArticle({
      title: "Updated",
      description: "Desc",
      body: "Body",
      tagList: [],
      coverImage: "",
      status: "published",
      slug: "test-article",
      headers: {},
    });
    expect(axios).toHaveBeenCalledWith(
      expect.objectContaining({ method: "PUT" })
    );
  });
});
