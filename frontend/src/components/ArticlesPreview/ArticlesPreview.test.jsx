// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { vi, describe, it, expect } from "vitest";

// Mock AuthContext
vi.mock("../../context/AuthContext", () => ({
  useAuth: () => ({ isAuth: false, headers: {} }),
}));

import ArticlesPreview from "./ArticlesPreview";

describe("ArticlesPreview", () => {
  it("renders empty message when no articles and not loading", () => {
    render(
      <MemoryRouter>
        <ArticlesPreview articles={[]} loading={false} updateArticles={() => {}} />
      </MemoryRouter>
    );
    expect(screen.getByText("No articles available.")).toBeDefined();
  });

  it("renders article titles when articles are provided", () => {
    const articles = [
      { slug: "test-1", title: "First Article", description: "Desc", author: { username: "u", image: "" }, createdAt: "2024-01-01", tagList: [], favorited: false, favoritesCount: 0 },
      { slug: "test-2", title: "Second Article", description: "Desc2", author: { username: "u", image: "" }, createdAt: "2024-01-01", tagList: [], favorited: false, favoritesCount: 0 },
    ];
    render(
      <MemoryRouter>
        <ArticlesPreview articles={articles} loading={false} updateArticles={() => {}} />
      </MemoryRouter>
    );
    expect(screen.getByText("First Article")).toBeDefined();
    expect(screen.getByText("Second Article")).toBeDefined();
  });

  it("renders view count with ion-eye icon", () => {
    const articles = [
      { slug: "test-slug", title: "Test Article", description: "Desc", author: { username: "u", image: "" }, createdAt: "2024-01-01", tagList: [], favorited: false, favoritesCount: 0 },
    ];
    const { container } = render(
      <MemoryRouter>
        <ArticlesPreview articles={articles} loading={false} updateArticles={() => {}} />
      </MemoryRouter>
    );
    const eyeIcon = container.querySelector(".ion-eye");
    expect(eyeIcon).toBeDefined();
    const viewsSpan = container.querySelector(".article-preview-views");
    expect(viewsSpan).toBeDefined();
  });
});
