import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import ArticlesPreview from "./ArticlesPreview";

// Mock the useAuth hook
vi.mock("../../context/AuthContext", () => ({
  useAuth: () => ({
    headers: {},
    isAuth: false,
    loggedUser: {},
  }),
}));

const mockArticles = [
  {
    slug: "test-article-1",
    title: "Test Article 1",
    description: "Description 1",
    author: { username: "user1", image: "" },
    createdAt: "2024-01-01",
    favorited: false,
    favoritesCount: 5,
    tagList: ["javascript"],
  },
  {
    slug: "test-article-2",
    title: "Test Article 2",
    description: "Description 2",
    author: { username: "user2", image: "" },
    createdAt: "2024-01-02",
    favorited: true,
    favoritesCount: 10,
    tagList: ["react"],
  },
];

describe("ArticlesPreview", () => {
  it("renders article titles", () => {
    render(
      <MemoryRouter>
        <ArticlesPreview
          articles={mockArticles}
          loading={false}
          updateArticles={vi.fn()}
        />
      </MemoryRouter>,
    );

    expect(screen.getByText("Test Article 1")).toBeInTheDocument();
    expect(screen.getByText("Test Article 2")).toBeInTheDocument();
  });

  it("renders view count for each article", () => {
    render(
      <MemoryRouter>
        <ArticlesPreview
          articles={mockArticles}
          loading={false}
          updateArticles={vi.fn()}
        />
      </MemoryRouter>,
    );

    const viewElements = screen.getAllByText(/^\d+$/);
    // Should have view count numbers for each article
    expect(viewElements.length).toBeGreaterThanOrEqual(2);
  });

  it("renders loading state", () => {
    render(
      <MemoryRouter>
        <ArticlesPreview articles={[]} loading={true} updateArticles={vi.fn()} />
      </MemoryRouter>,
    );

    expect(screen.getByText("Loading article...")).toBeInTheDocument();
  });

  it("renders empty state", () => {
    render(
      <MemoryRouter>
        <ArticlesPreview
          articles={[]}
          loading={false}
          updateArticles={vi.fn()}
        />
      </MemoryRouter>,
    );

    expect(screen.getByText("No articles available.")).toBeInTheDocument();
  });
});
