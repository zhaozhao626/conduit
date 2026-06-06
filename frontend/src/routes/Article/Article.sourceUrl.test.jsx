import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Article from "./Article";

vi.mock("../../context/AuthContext", () => ({
  useAuth: () => ({
    headers: {},
    isAuth: true,
    loggedUser: { username: "reader" },
  }),
}));

const article = (sourceUrl) => ({
  author: {
    bio: null,
    followersCount: 0,
    following: false,
    image: null,
    username: "author",
  },
  body: "Article body",
  createdAt: "2026-06-06T12:00:00.000Z",
  sourceUrl,
  tagList: [],
  title: "Article title",
});

describe("Article sourceUrl detail display", () => {
  test("renders an external source link when sourceUrl is present", () => {
    render(
      <MemoryRouter
        initialEntries={[
          {
            pathname: "/article/article-title",
            state: article("https://example.com/source"),
          },
        ]}
      >
        <Routes>
          <Route path="/article/:slug" element={<Article />} />
        </Routes>
      </MemoryRouter>,
    );

    const source = screen.getByRole("link", { name: "Source" });

    expect(source).toHaveAttribute("href", "https://example.com/source");
    expect(source).toHaveAttribute("target", "_blank");
  });

  test("omits the source link when sourceUrl is absent", () => {
    render(
      <MemoryRouter
        initialEntries={[
          {
            pathname: "/article/article-title",
            state: article(null),
          },
        ]}
      >
        <Routes>
          <Route path="/article/:slug" element={<Article />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.queryByRole("link", { name: "Source" })).not.toBeInTheDocument();
  });
});
