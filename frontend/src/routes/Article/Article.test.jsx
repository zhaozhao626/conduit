// @vitest-environment jsdom
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

vi.mock("../../context/AuthContext", () => ({
  useAuth: () => ({
    headers: {},
    isAuth: false,
    loggedUser: { username: "otheruser", image: "", bio: "", email: "", token: "" },
  }),
  default: ({ children }) => children,
}));

vi.mock("../../services/getArticle", () => ({
  default: () => Promise.resolve({}),
}));

const mockNavigate = vi.fn();
let mockLocationState = {};

vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    useLocation: () => ({ state: mockLocationState }),
    useParams: () => ({ slug: "test-slug" }),
    useNavigate: () => mockNavigate,
  };
});

import Article from "./Article";

const baseArticle = {
  title: "Test Article",
  body: "Test body content",
  coverImage: "https://example.com/cover.jpg",
  createdAt: "2024-01-01",
  author: { username: "testuser", image: "" },
  tagList: [],
};

describe("Article detail page coverImage (AC8)", () => {
  it("should render cover image when article has coverImage", () => {
    mockLocationState = { ...baseArticle };

    const { container } = render(
      <MemoryRouter>
        <Article />
      </MemoryRouter>,
    );

    const img = container.querySelector(".article-cover-image--detail");

    expect(img).not.toBeNull();
    expect(img.src).toBe("https://example.com/cover.jpg");
    expect(img.alt).toBe("Test Article");
    expect(img.classList.contains("article-cover-image")).toBe(true);
  });

  it("should not render cover image when article has no coverImage", () => {
    mockLocationState = {
      title: "Test Article",
      body: "Test body content",
      createdAt: "2024-01-01",
      author: { username: "testuser", image: "" },
      tagList: [],
    };

    const { container } = render(
      <MemoryRouter>
        <Article />
      </MemoryRouter>,
    );

    const img = container.querySelector(".article-cover-image--detail");

    expect(img).toBeNull();
  });
});
