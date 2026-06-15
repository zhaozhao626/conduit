import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ArticlesPreview from "./ArticlesPreview";

// Mock FavButton to avoid useAuth context dependency
vi.mock("../FavButton", () => ({
  default: () => <button>Fav</button>,
}));

// Reading count formula: slug.length * 137 % 10000 + 1
function readingCount(slug) {
  return (slug.length * 137) % 10000 + 1;
}

describe("reading count formula", () => {
  it("returns a positive integer for any slug", () => {
    expect(readingCount("a")).toBeGreaterThan(0);
    expect(readingCount("short-slug")).toBeGreaterThan(0);
    expect(readingCount("a-very-long-article-slug-here")).toBeGreaterThan(0);
  });

  it("returns different values for different-length slugs", () => {
    const short = readingCount("ab");       // length 2
    const long = readingCount("abcdefghij"); // length 10
    expect(short).not.toBe(long);
  });

  it("returns value in range 1..10000", () => {
    // max possible: length * 137 % 10000 + 1, always <= 10000
    const val = readingCount("x".repeat(100));
    expect(val).toBeGreaterThanOrEqual(1);
    expect(val).toBeLessThanOrEqual(10000);
  });
});

describe("ArticlesPreview reading count rendering", () => {
  const articles = [
    {
      slug: "test-article-slug",
      title: "Test Title",
      description: "Test description",
      author: { username: "testuser", image: "" },
      createdAt: "2024-01-01",
      favorited: false,
      favoritesCount: 0,
      tagList: [],
    },
  ];

  it("renders reading count element with ion-eye icon", () => {
    render(
      <MemoryRouter>
        <ArticlesPreview articles={articles} loading={false} />
      </MemoryRouter>,
    );
    const readingEl = document.querySelector(".reading-count");
    expect(readingEl).toBeTruthy();
    expect(readingEl.querySelector(".ion-eye")).toBeTruthy();
  });

  it("displays a positive reading count number", () => {
    render(
      <MemoryRouter>
        <ArticlesPreview articles={articles} loading={false} />
      </MemoryRouter>,
    );
    const readingEl = document.querySelector(".reading-count");
    const text = readingEl.textContent;
    const number = parseInt(text.replace(/[^0-9]/g, ""), 10);
    expect(number).toBeGreaterThan(0);
  });

  it("shows expected count for known slug", () => {
    render(
      <MemoryRouter>
        <ArticlesPreview articles={articles} loading={false} />
      </MemoryRouter>,
    );
    const readingEl = document.querySelector(".reading-count");
    const expected = readingCount("test-article-slug");
    expect(readingEl.textContent).toContain(String(expected));
  });
});
