// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, test, expect, vi, afterEach } from "vitest";
import ArticlesPreview from "./ArticlesPreview";

vi.mock("../../context/AuthContext", () => ({
  useAuth: () => ({
    isAuth: false,
    headers: {},
    loggedUser: null,
  }),
}));

const mockArticles = [
  {
    slug: "test-article",
    title: "Test Article",
    description: "A test description",
    coverImage: "https://example.com/img.jpg",
    createdAt: "2026-01-01T00:00:00Z",
    tagList: ["test"],
    author: { username: "testuser", image: "" },
    favorited: false,
    favoritesCount: 0,
  },
  {
    slug: "no-cover",
    title: "No Cover Article",
    description: "Description",
    coverImage: null,
    createdAt: "2026-01-01T00:00:00Z",
    tagList: [],
    author: { username: "testuser", image: "" },
    favorited: false,
    favoritesCount: 0,
  },
];

function renderWithRouter(ui) {
  return render(<MemoryRouter>{ui}</MemoryRouter>);
}

afterEach(() => {
  cleanup();
});

describe("ArticlesPreview", () => {
  test("renders empty state when no articles", () => {
    renderWithRouter(
      <ArticlesPreview articles={[]} loading={false} updateArticles={() => {}} />,
    );
    expect(screen.getByText(/No articles available/)).toBeDefined();
  });

  test("renders articles with titles", () => {
    renderWithRouter(
      <ArticlesPreview articles={mockArticles} loading={false} updateArticles={() => {}} />,
    );
    expect(screen.getByText("Test Article")).toBeDefined();
    expect(screen.getByText("No Cover Article")).toBeDefined();
  });

  test("renders cover image when coverImage is present", () => {
    renderWithRouter(
      <ArticlesPreview articles={[mockArticles[0]]} loading={false} updateArticles={() => {}} />,
    );
    const img = screen.getByRole("img", { name: "Test Article" });
    expect(img).toBeDefined();
    expect(img.getAttribute("src")).toBe("https://example.com/img.jpg");
    expect(img.className).toContain("article-cover-preview");
  });

  test("does not render cover image when coverImage is null", () => {
    renderWithRouter(
      <ArticlesPreview articles={[mockArticles[1]]} loading={false} updateArticles={() => {}} />,
    );
    const img = screen.queryByRole("img", { name: "No Cover Article" });
    expect(img).toBeNull();
  });
});
