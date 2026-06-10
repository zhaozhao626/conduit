// @vitest-environment jsdom
import { it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ArticlesPreview from "./ArticlesPreview";

vi.mock("../../context/AuthContext", () => ({
  useAuth: () => ({ headers: null, isAuth: false }),
  default: ({ children }) => children,
}));

const articles = [
  {
    slug: "first-article",
    title: "First",
    description: "Desc 1",
    author: { username: "user1", image: "" },
    createdAt: "2024-01-01",
    favorited: false,
    favoritesCount: 0,
    tagList: [],
  },
  {
    slug: "second-article",
    title: "Second",
    description: "Desc 2",
    author: { username: "user2", image: "" },
    createdAt: "2024-02-01",
    favorited: false,
    favoritesCount: 0,
    tagList: [],
  },
];

const updateArticles = () => {};

it("should render ion-eye icon in each article card", () => {
  const { container } = render(
    <MemoryRouter>
      <ArticlesPreview articles={articles} loading={false} updateArticles={updateArticles} />
    </MemoryRouter>,
  );

  const icons = container.querySelectorAll(".ion-eye");

  expect(icons.length).toBe(2);
});

it("should show no articles message without ion-eye when list is empty", () => {
  const { container } = render(
    <MemoryRouter>
      <ArticlesPreview articles={[]} loading={false} updateArticles={updateArticles} />
    </MemoryRouter>,
  );

  expect(screen.getByText("No articles available.")).toBeDefined();
  expect(container.querySelector(".ion-eye")).toBeNull();
});

it("should not show ion-eye during loading state", () => {
  const { container } = render(
    <MemoryRouter>
      <ArticlesPreview articles={[]} loading={true} updateArticles={updateArticles} />
    </MemoryRouter>,
  );

  expect(screen.getByText("Loading article...")).toBeDefined();
  expect(container.querySelector(".ion-eye")).toBeNull();
});

it("should display different view counts for different articles", () => {
  const { container } = render(
    <MemoryRouter>
      <ArticlesPreview articles={articles} loading={false} updateArticles={updateArticles} />
    </MemoryRouter>,
  );

  const viewsElements = container.querySelectorAll(".views-count");

  expect(viewsElements.length).toBe(2);
  expect(viewsElements[0].textContent).not.toBe(viewsElements[1].textContent);
});

it("should render cover image when article has coverImage", () => {
  const articlesWithCover = [
    {
      ...articles[0],
      coverImage: "https://example.com/cover.jpg",
    },
  ];

  const { container } = render(
    <MemoryRouter>
      <ArticlesPreview articles={articlesWithCover} loading={false} updateArticles={updateArticles} />
    </MemoryRouter>,
  );

  const img = container.querySelector(".article-cover-image");

  expect(img).not.toBeNull();
  expect(img.src).toBe("https://example.com/cover.jpg");
  expect(img.alt).toBe("First");
});

it("should not render cover image when article has no coverImage", () => {
  const { container } = render(
    <MemoryRouter>
      <ArticlesPreview articles={articles} loading={false} updateArticles={updateArticles} />
    </MemoryRouter>,
  );

  const img = container.querySelector(".article-cover-image");

  expect(img).toBeNull();
});

it("should not render cover image when coverImage is empty string", () => {
  const articlesWithEmptyCover = [
    {
      ...articles[0],
      coverImage: "",
    },
  ];

  const { container } = render(
    <MemoryRouter>
      <ArticlesPreview articles={articlesWithEmptyCover} loading={false} updateArticles={updateArticles} />
    </MemoryRouter>,
  );

  const img = container.querySelector(".article-cover-image");

  expect(img).toBeNull();
});
