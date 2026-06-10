// @vitest-environment jsdom
import { describe, test, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ArticlesPreview from "./ArticlesPreview";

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

describe("ArticlesPreview - view count", () => {
  test("renders view count for each article", () => {
    renderComponent();
    const viewCountElements = document.querySelectorAll(".view-count");
    expect(viewCountElements.length).toBe(2);
  });

  test("view count contains ion-eye icon", () => {
    renderComponent();
    const eyeIcons = document.querySelectorAll(".ion-eye");
    expect(eyeIcons.length).toBeGreaterThan(0);
  });

  test("shows loading message when loading and no articles", () => {
    renderComponent([], true);
    expect(screen.getByText("Loading article...")).toBeDefined();
  });

  test("shows no articles message when empty and not loading", () => {
    renderComponent([], false);
    expect(screen.getByText("No articles available.")).toBeDefined();
  });
});
