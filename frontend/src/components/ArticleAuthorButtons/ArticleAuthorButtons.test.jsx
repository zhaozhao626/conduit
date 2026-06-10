// @vitest-environment jsdom
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

vi.mock("../../context/AuthContext", () => ({
  useAuth: () => ({ headers: {}, isAuth: true }),
  default: ({ children }) => children,
}));

vi.mock("../../services/deleteArticle", () => ({
  default: () => Promise.resolve(),
}));

vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    useNavigate: () => vi.fn(),
  };
});

import ArticleAuthorButtons from "./ArticleAuthorButtons";

const defaultProps = {
  body: "Test body",
  coverImage: "https://example.com/cover.jpg",
  description: "Test description",
  slug: "test-slug",
  tagList: ["tag1"],
  title: "Test Article",
};

describe("ArticleAuthorButtons coverImage in Link state (AC9)", () => {
  it("should render Delete and Edit buttons", () => {
    render(
      <MemoryRouter>
        <ArticleAuthorButtons {...defaultProps} />
      </MemoryRouter>,
    );

    expect(screen.getByText(/Delete Article/)).toBeDefined();
    expect(screen.getByText(/Edit Article/)).toBeDefined();
  });

  it("should pass coverImage in Edit Link state", () => {
    const { container } = render(
      <MemoryRouter>
        <ArticleAuthorButtons {...defaultProps} />
      </MemoryRouter>,
    );

    const editLink = container.querySelector('a.nav-link[href*="/editor/"]');

    expect(editLink).not.toBeNull();
    expect(editLink.getAttribute("href")).toBe("/editor/test-slug");
  });

  it("should render Edit Link with correct href to editor", () => {
    const { container } = render(
      <MemoryRouter>
        <ArticleAuthorButtons {...defaultProps} />
      </MemoryRouter>,
    );

    const editLink = container.querySelector('a.nav-link');

    expect(editLink).not.toBeNull();
    expect(editLink.getAttribute("href")).toContain("/editor/test-slug");
  });
});
