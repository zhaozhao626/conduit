// @vitest-environment jsdom
import { describe, test, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ArticlesPreview from "./ArticlesPreview";
import viewCount from "../../helpers/viewCount";

afterEach(() => {
  cleanup();
});

vi.mock("../../context/AuthContext", () => ({
  useAuth: () => ({
    headers: { Authorization: "Token fake" },
    isAuth: true,
    loggedUser: { username: "testuser", image: "", bio: "" },
    setAuthState: () => {},
  }),
  default: ({ children }) => children,
}));

const mockArticles = [
  {
    slug: "test-article-1",
    title: "Test Article 1",
    description: "Desc 1",
    createdAt: "2024-01-01T00:00:00.000Z",
    author: { username: "user1", image: "" },
    tagList: [],
    favorited: false,
    favoritesCount: 0,
    coverImage: undefined,
  },
  {
    slug: "test-article-2",
    title: "Test Article 2",
    description: "Desc 2",
    createdAt: "2024-01-02T00:00:00.000Z",
    author: { username: "user2", image: "" },
    tagList: [],
    favorited: false,
    favoritesCount: 0,
    coverImage: undefined,
  },
];

function renderComponent(articles = mockArticles, loading = false) {
  const updateArticles = () => {};
  return render(
    <MemoryRouter>
      <ArticlesPreview
        articles={articles}
        loading={loading}
        updateArticles={updateArticles}
      />
    </MemoryRouter>
  );
}

describe("ArticlesPreview - empty/loading states", () => {
  test("shows loading message when loading and no articles", () => {
    renderComponent([], true);
    expect(screen.getByText("Loading article...")).toBeDefined();
  });

  test("shows no articles message when empty and not loading", () => {
    renderComponent([], false);
    expect(screen.getByText("No articles available.")).toBeDefined();
  });
});

describe("ArticlesPreview - cover image", () => {
  test("renders cover image when coverImage is provided", () => {
    const articlesWithCover = [
      {
        ...mockArticles[0],
        coverImage: "https://example.com/cover.jpg",
      },
    ];
    renderComponent(articlesWithCover);
    const img = document.querySelector(".article-cover-preview");
    expect(img).not.toBeNull();
    expect(img.src).toBe("https://example.com/cover.jpg");
    expect(img.alt).toBe("Test Article 1");
  });

  test("does not render cover image when coverImage is null", () => {
    const articlesNoCover = [
      {
        slug: "no-cover-1",
        title: "No Cover",
        description: "Desc",
        createdAt: "2024-01-01T00:00:00.000Z",
        author: { username: "user1", image: "" },
        tagList: [],
        favorited: false,
        favoritesCount: 0,
        coverImage: null,
      },
    ];
    renderComponent(articlesNoCover);
    const img = document.querySelector(".article-cover-preview");
    expect(img).toBeNull();
  });

  test("does not render cover image when coverImage is undefined", () => {
    const articlesUndefined = [
      {
        slug: "no-cover-2",
        title: "No Cover 2",
        description: "Desc",
        createdAt: "2024-01-01T00:00:00.000Z",
        author: { username: "user1", image: "" },
        tagList: [],
        favorited: false,
        favoritesCount: 0,
      },
    ];
    renderComponent(articlesUndefined);
    const img = document.querySelector(".article-cover-preview");
    expect(img).toBeNull();
  });
});

describe("ArticlesPreview - view count", () => {
  test("renders view count for each article", () => {
    renderComponent();
    const expected1 = viewCount("test-article-1");
    const expected2 = viewCount("test-article-2");
    const viewsSpans = document.querySelectorAll(".article-preview-views");
    expect(viewsSpans.length).toBe(2);
    expect(viewsSpans[0].textContent).toContain(String(expected1));
    expect(viewsSpans[1].textContent).toContain(String(expected2));
  });
});
