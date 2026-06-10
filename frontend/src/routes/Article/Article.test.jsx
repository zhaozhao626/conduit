// @vitest-environment jsdom
import { describe, test, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, waitFor, cleanup } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Article from "./Article";

// Mock services
vi.mock("../../services/getArticle", () => ({
  default: vi.fn(),
}));

// Mock AuthContext
vi.mock("../../context/AuthContext", () => ({
  useAuth: () => ({
    headers: { Authorization: "Token test-token" },
    isAuth: false,
    loggedUser: null,
  }),
}));

// Mock child components that depend on auth context
vi.mock("../../components/ArticlesButtons", () => ({
  default: () => <div data-testid="articles-buttons" />,
}));
vi.mock("../../components/ArticleMeta", () => ({
  default: ({ children }) => <div data-testid="article-meta">{children}</div>,
}));
vi.mock("../../components/BannerContainer", () => ({
  default: ({ children }) => <div data-testid="banner">{children}</div>,
}));
vi.mock("../../components/ArticleTags", () => ({
  default: ({ tagList }) => (
    <div data-testid="article-tags">
      {tagList && tagList.map((t) => <span key={t}>{t}</span>)}
    </div>
  ),
}));

import getArticle from "../../services/getArticle";

const mockArticle = {
  slug: "test-article",
  title: "Test Article",
  body:
    "This is a test article body with enough words to calculate reading time. " +
    "It contains multiple sentences to ensure we have a meaningful word count for testing purposes.",
  tagList: ["test"],
  createdAt: "2024-01-01T00:00:00.000Z",
  author: {
    username: "testuser",
    image: "",
    bio: "",
    following: false,
    followersCount: 0,
  },
  favorited: false,
  favoritesCount: 0,
};

function renderAt(slug = "test-article", state = null) {
  const initialEntries = state
    ? [{ pathname: `/article/${slug}`, state }]
    : [`/article/${slug}`];
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <Routes>
        <Route path="/article/:slug" element={<Article />}>
          <Route index element={<div />} />
        </Route>
      </Routes>
    </MemoryRouter>
  );
}

describe("Article - word count statistics", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  test("displays word count for article with body", async () => {
    getArticle.mockResolvedValue(mockArticle);
    renderAt();

    await waitFor(() => {
      expect(screen.getByText(/本文共/)).toBeDefined();
    });
  });

  test("does not display word count when body is empty", async () => {
    getArticle.mockResolvedValue({ ...mockArticle, body: "" });
    renderAt();

    await waitFor(() => {
      expect(screen.getByText("Test Article")).toBeDefined();
    });
    expect(screen.queryByText(/本文共/)).toBeNull();
  });

  test("displays word count when article is passed via state", () => {
    renderAt("test-article", mockArticle);
    expect(screen.getByText(/本文共/)).toBeDefined();
  });
});
