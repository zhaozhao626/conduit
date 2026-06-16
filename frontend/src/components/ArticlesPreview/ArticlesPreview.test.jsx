// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

// Mock FavButton to avoid AuthContext dependency
vi.mock("../FavButton", () => ({
  default: () => <button>Fav</button>,
}));

// Mock ArticleMeta to simplify
vi.mock("../ArticleMeta", () => ({
  default: ({ children, author, createdAt }) => (
    <div data-testid="article-meta">
      <span>{author?.username}</span>
      <span>{createdAt}</span>
      {children}
    </div>
  ),
}));

// Mock ArticleTags
vi.mock("../ArticleTags", () => ({
  default: ({ tagList }) => (
    <ul data-testid="article-tags">
      {tagList?.map((tag) => <li key={tag}>{tag}</li>)}
    </ul>
  ),
}));

import ArticlesPreview from "./ArticlesPreview";

const mockArticle = {
  slug: "test-article-slug",
  title: "Test Article",
  description: "This is a test description",
  tagList: ["test"],
  author: { username: "testuser" },
  createdAt: "2024-01-01T00:00:00.000Z",
  favorited: false,
  favoritesCount: 0,
};

afterEach(() => cleanup());

describe("ArticlesPreview reading count", () => {
  it("renders reading count element with ion-eye icon", () => {
    render(
      <MemoryRouter>
        <ArticlesPreview articles={[mockArticle]} loading={false} updateArticles={() => {}} />
      </MemoryRouter>
    );
    const readingCount = document.querySelector(".reading-count");
    expect(readingCount).toBeTruthy();
    const icon = readingCount.querySelector(".ion-eye");
    expect(icon).toBeTruthy();
  });

  it("displays a positive integer as reading count", () => {
    render(
      <MemoryRouter>
        <ArticlesPreview articles={[mockArticle]} loading={false} updateArticles={() => {}} />
      </MemoryRouter>
    );
    const readingCount = document.querySelector(".reading-count");
    const text = readingCount.textContent;
    const number = parseInt(text.replace(/[^\d]/g, ""), 10);
    expect(number).toBeGreaterThan(0);
    expect(number).toBeLessThanOrEqual(10000);
  });

  it("reading count is deterministic for same slug", () => {
    const { unmount } = render(
      <MemoryRouter>
        <ArticlesPreview articles={[mockArticle]} loading={false} updateArticles={() => {}} />
      </MemoryRouter>
    );
    const first = document.querySelector(".reading-count").textContent;
    unmount();
    render(
      <MemoryRouter>
        <ArticlesPreview articles={[mockArticle]} loading={false} updateArticles={() => {}} />
      </MemoryRouter>
    );
    const second = document.querySelector(".reading-count").textContent;
    expect(first).toBe(second);
  });

  it("renders loading state without error", () => {
    render(
      <MemoryRouter>
        <ArticlesPreview articles={[]} loading={true} updateArticles={() => {}} />
      </MemoryRouter>
    );
    expect(screen.getByText("Loading article...")).toBeTruthy();
    expect(document.querySelector(".reading-count")).toBeNull();
  });
});
