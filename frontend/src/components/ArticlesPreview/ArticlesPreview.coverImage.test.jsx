import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ArticlesPreview from "./ArticlesPreview";

vi.mock("../ArticleMeta", () => ({
  default: ({ children }) => <div>{children}</div>,
}));
vi.mock("../ArticleTags", () => ({
  default: () => <div data-testid="article-tags" />,
}));
vi.mock("../FavButton", () => ({
  default: () => <button type="button">Favorite</button>,
}));

const baseArticle = {
  author: { username: "author" },
  createdAt: "2026-06-06T00:00:00.000Z",
  description: "Description",
  favorited: false,
  favoritesCount: 0,
  slug: "article-slug",
  tagList: [],
  title: "Article title",
};

describe("ArticlesPreview coverImage rendering", () => {
  test("renders a cover image only when an article has one", () => {
    render(
      <MemoryRouter>
        <ArticlesPreview
          articles={[
            { ...baseArticle, coverImage: "https://example.com/cover.png" },
            { ...baseArticle, slug: "without-cover", coverImage: null },
          ]}
          updateArticles={vi.fn()}
        />
      </MemoryRouter>,
    );

    const image = screen.getByRole("img", { name: "Cover for Article title" });
    expect(image).toHaveAttribute("src", "https://example.com/cover.png");
    expect(screen.getAllByText("Article title")).toHaveLength(2);
    expect(screen.getAllByRole("img")).toHaveLength(1);
  });
});

describe("ArticlesPreview readingTimeMinutes rendering", () => {
  test("renders reading time only when an article has it", () => {
    render(
      <MemoryRouter>
        <ArticlesPreview
          articles={[
            { ...baseArticle, readingTimeMinutes: 3 },
            { ...baseArticle, slug: "without-reading-time" },
          ]}
          updateArticles={vi.fn()}
        />
      </MemoryRouter>,
    );

    expect(screen.getByText("3 min read")).toBeInTheDocument();
    expect(screen.getAllByText("Read more...")).toHaveLength(2);
    expect(screen.queryByText("undefined min read")).not.toBeInTheDocument();
  });
});
