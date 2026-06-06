import "@testing-library/jest-dom/vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import ArticleEditorForm from "./ArticleEditorForm";
import getArticle from "../../services/getArticle";
import setArticle from "../../services/setArticle";

vi.mock("../../context/AuthContext", () => ({
  useAuth: () => ({
    headers: { Authorization: "Token test" },
    isAuth: true,
    loggedUser: { username: "author" },
  }),
}));

vi.mock("../../services/getArticle", () => ({
  default: vi.fn(),
}));

vi.mock("../../services/setArticle", () => ({
  default: vi.fn(),
}));

describe("ArticleEditorForm sourceUrl", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("submits sourceUrl with the article payload", async () => {
    const user = userEvent.setup();
    setArticle.mockResolvedValue("article-title");

    render(
      <MemoryRouter initialEntries={["/editor"]}>
        <Routes>
          <Route path="/editor" element={<ArticleEditorForm />} />
          <Route path="/article/:slug" element={<div>Saved</div>} />
        </Routes>
      </MemoryRouter>,
    );

    await user.type(screen.getByPlaceholderText("Article Title"), "Title");
    await user.type(
      screen.getByPlaceholderText("What's this article about?"),
      "Description",
    );
    await user.type(
      screen.getByPlaceholderText("Source URL (optional)"),
      "https://example.com/source",
    );
    await user.type(
      screen.getByPlaceholderText("Write your article (in markdown)"),
      "Body",
    );
    await user.click(screen.getByRole("button", { name: "Publish Article" }));

    await waitFor(() =>
      expect(setArticle).toHaveBeenCalledWith(
        expect.objectContaining({
          sourceUrl: "https://example.com/source",
        }),
      ),
    );
  });

  test("backfills sourceUrl when editing an existing article", async () => {
    getArticle.mockResolvedValue({
      author: { username: "author" },
      body: "Body",
      description: "Description",
      sourceUrl: "https://example.com/source",
      tagList: ["source"],
      title: "Title",
    });

    render(
      <MemoryRouter initialEntries={["/editor/source-title"]}>
        <Routes>
          <Route path="/editor/:slug" element={<ArticleEditorForm />} />
        </Routes>
      </MemoryRouter>,
    );

    await waitFor(() =>
      expect(screen.getByPlaceholderText("Source URL (optional)")).toHaveValue(
        "https://example.com/source",
      ),
    );
  });
});
