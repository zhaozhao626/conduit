import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import ArticlesPreview from "../../components/ArticlesPreview/ArticlesPreview";

vi.mock("../../context/AuthContext", () => ({
  useAuth: () => ({ isAuth: false, headers: {}, loggedUser: null }),
}));

describe("ArticlesPreview", () => {
  const baseArticle = {
    slug: "test-article",
    title: "Test Title",
    description: "Test desc",
    createdAt: "2025-01-01T00:00:00Z",
    author: { username: "testuser", image: "" },
    favorited: false,
    favoritesCount: 0,
    tagList: [],
  };

  const renderWithRouter = (ui) =>
    render(<MemoryRouter>{ui}</MemoryRouter>);

  it("should render coverImage when article has coverImage", () => {
    const articles = [{ ...baseArticle, coverImage: "https://example.com/img.jpg" }];
    renderWithRouter(
      <ArticlesPreview articles={articles} loading={false} updateArticles={vi.fn()} />,
    );

    const img = screen.getByAltText("Test Title");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "https://example.com/img.jpg");
    expect(img).toHaveClass("article-cover-preview");
  });

  it("should not render coverImage when article has no coverImage", () => {
    const articles = [baseArticle];
    renderWithRouter(
      <ArticlesPreview articles={articles} loading={false} updateArticles={vi.fn()} />,
    );

    expect(screen.queryByAltText("Test Title")).not.toBeInTheDocument();
  });

  it("should render Draft badge when article status is draft", () => {
    const articles = [{ ...baseArticle, status: "draft" }];
    renderWithRouter(
      <ArticlesPreview articles={articles} loading={false} updateArticles={vi.fn()} />,
    );

    expect(screen.getByText("Draft")).toBeInTheDocument();
  });

  it("should not render Draft badge when article is published", () => {
    const articles = [{ ...baseArticle, status: "published" }];
    renderWithRouter(
      <ArticlesPreview articles={articles} loading={false} updateArticles={vi.fn()} />,
    );

    expect(screen.queryByText("Draft")).not.toBeInTheDocument();
  });

  it("should render article title and description", () => {
    const articles = [baseArticle];
    renderWithRouter(
      <ArticlesPreview articles={articles} loading={false} updateArticles={vi.fn()} />,
    );

    expect(screen.getByText("Test Title")).toBeInTheDocument();
    expect(screen.getByText("Test desc")).toBeInTheDocument();
  });

  it("should render loading message when loading", () => {
    renderWithRouter(
      <ArticlesPreview articles={[]} loading={true} updateArticles={vi.fn()} />,
    );

    expect(screen.getByText("Loading article...")).toBeInTheDocument();
  });

  it("should render empty message when no articles and not loading", () => {
    renderWithRouter(
      <ArticlesPreview articles={[]} loading={false} updateArticles={vi.fn()} />,
    );

    expect(screen.getByText("No articles available.")).toBeInTheDocument();
  });
});
