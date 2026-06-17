import { vi, describe, it, expect, beforeEach } from "vitest";
import axios from "axios";
import setArticle from "./setArticle";

vi.mock("axios");
vi.mock("../helpers/errorHandler", () => ({
  default: vi.fn(),
}));

describe("setArticle", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should include status in POST request body for new article", async () => {
    axios.mockResolvedValue({
      data: { article: { slug: "test-article" } },
    });

    await setArticle({
      headers: { Authorization: "Token test" },
      title: "Test Article",
      description: "A test",
      body: "Body content",
      tagList: [],
      status: "published",
    });

    expect(axios).toHaveBeenCalledWith(
      expect.objectContaining({
        method: "POST",
        data: {
          article: {
            title: "Test Article",
            description: "A test",
            body: "Body content",
            tagList: [],
            status: "published",
          },
        },
      }),
    );
  });

  it("should include status=draft when saving as draft", async () => {
    axios.mockResolvedValue({
      data: { article: { slug: "draft-article" } },
    });

    await setArticle({
      headers: { Authorization: "Token test" },
      title: "Draft Article",
      description: "A draft",
      body: "Draft content",
      tagList: [],
      status: "draft",
    });

    expect(axios).toHaveBeenCalledWith(
      expect.objectContaining({
        data: {
          article: expect.objectContaining({
            status: "draft",
          }),
        },
      }),
    );
  });

  it("should include status in PUT request body for update", async () => {
    axios.mockResolvedValue({
      data: { article: { slug: "existing-article" } },
    });

    await setArticle({
      headers: { Authorization: "Token test" },
      slug: "existing-article",
      title: "Updated Article",
      description: "Updated",
      body: "Updated body",
      tagList: [],
      status: "published",
    });

    expect(axios).toHaveBeenCalledWith(
      expect.objectContaining({
        method: "PUT",
        url: "api/articles/existing-article",
        data: {
          article: expect.objectContaining({
            status: "published",
          }),
        },
      }),
    );
  });
});
