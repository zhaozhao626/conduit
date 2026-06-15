// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ArticlesPreview from "./ArticlesPreview";

afterEach(cleanup);

// Mock AuthContext
vi.mock("../../context/AuthContext", () => ({
  useAuth: () => ({ isAuth: false, loggedUser: null, headers: {} }),
}));

const mockArticles = [
  {
    slug: "test-1",
    title: "Test Article",
    description: "Test desc",
    coverImage: "https://example.com/cover.jpg",
    createdAt: "2026-01-01",
    author: { username: "testuser" },
    tagList: [],
    favorited: false,
    favoritesCount: 0,
  },
];

describe("ArticlesPreview cover image", () => {
  it("renders cover image when coverImage is present", () => {
    render(
      <MemoryRouter>
        <ArticlesPreview articles={mockArticles} loading={false} updateArticles={() => {}} />
      </MemoryRouter>
    );
    const img = document.querySelector("img.article-cover-preview");
    expect(img).toBeTruthy();
    expect(img.src).toBe("https://example.com/cover.jpg");
  });

  it("does not render cover image when coverImage is absent", () => {
    const articlesNoCover = [{ ...mockArticles[0], coverImage: null }];
    render(
      <MemoryRouter>
        <ArticlesPreview articles={articlesNoCover} loading={false} updateArticles={() => {}} />
      </MemoryRouter>
    );
    const img = document.querySelector("img.article-cover-preview");
    expect(img).toBeNull();
  });

  it("renders article title and description", () => {
    render(
      <MemoryRouter>
        <ArticlesPreview articles={mockArticles} loading={false} updateArticles={() => {}} />
      </MemoryRouter>
    );
    expect(screen.getByText("Test Article")).toBeTruthy();
    expect(screen.getByText("Test desc")).toBeTruthy();
  });

  it("renders loading message when loading is true and no articles", () => {
    render(
      <MemoryRouter>
        <ArticlesPreview articles={[]} loading={true} updateArticles={() => {}} />
      </MemoryRouter>
    );
    expect(screen.getByText("Loading article...")).toBeTruthy();
  });

  it("renders no articles message when not loading and no articles", () => {
    render(
      <MemoryRouter>
        <ArticlesPreview articles={[]} loading={false} updateArticles={() => {}} />
      </MemoryRouter>
    );
    expect(screen.getByText("No articles available.")).toBeTruthy();
  });
});
