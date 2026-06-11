/** @vitest-environment jsdom */
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, describe, test, expect, vi } from "vitest";
import Article from "./Article";

vi.mock("../../services/getArticle", () => ({ default: vi.fn() }));

// Mock useAuth
vi.mock("../../context/AuthContext", () => ({
  useAuth: () => ({
    isAuth: false,
    headers: {},
    loggedUser: null,
  }),
}));

// Mock ArticlesButtons to avoid loggedUser.username null access
vi.mock("../../components/ArticlesButtons", () => ({
  default: () => <div data-testid="articles-buttons" />,
}));

afterEach(() => cleanup());

function renderArticle(articleState) {
  return render(
    <MemoryRouter initialEntries={[{ pathname: "/article/test", state: articleState }]}>
      <Routes>
        <Route path="/article/:slug" element={<Article />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("Article page", () => {
  test("renders cover image when coverImage is provided", () => {
    renderArticle({
      title: "Test",
      body: "Content",
      tagList: [],
      createdAt: "2026-01-01",
      updatedAt: "2026-01-01",
      author: { username: "user" },
      coverImage: "https://example.com/cover.jpg",
    });
    const img = screen.getByAltText("Test");
    expect(img).toBeDefined();
    expect(img.src).toContain("cover.jpg");
  });

  test("does not render cover image when coverImage is absent", () => {
    renderArticle({
      title: "Test No Cover",
      body: "Content",
      tagList: [],
      createdAt: "2026-01-01",
      updatedAt: "2026-01-01",
      author: { username: "user" },
      coverImage: null,
    });
    const img = screen.queryByAltText("Test No Cover");
    expect(img).toBeNull();
  });

  test("shows last edited when updatedAt differs from createdAt", () => {
    renderArticle({
      title: "Edited Article",
      body: "Content",
      tagList: [],
      createdAt: "2026-01-01T00:00:00Z",
      updatedAt: "2026-01-02T00:00:00Z",
      author: { username: "user" },
      coverImage: null,
    });
    expect(screen.getByText(/最后编辑于/)).toBeDefined();
  });

  test("does not show last edited when updatedAt equals createdAt", () => {
    renderArticle({
      title: "New Article",
      body: "Content",
      tagList: [],
      createdAt: "2026-01-01T00:00:00Z",
      updatedAt: "2026-01-01T00:00:00Z",
      author: { username: "user" },
      coverImage: null,
    });
    expect(screen.queryByText(/最后编辑于/)).toBeNull();
  });
});
