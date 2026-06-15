// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from "vitest";
import { cleanup, render, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Article from "./Article";

afterEach(cleanup);

vi.mock("../../context/AuthContext", () => ({
  useAuth: () => ({ isAuth: true, headers: {}, loggedUser: { username: "viewer" } }),
}));

vi.mock("../../services/getArticle", () => ({
  default: vi.fn(() =>
    Promise.resolve({
      title: "Test",
      body: "Hello",
      tagList: [],
      createdAt: "2026-06-10T12:00:00Z",
      updatedAt: "2026-06-12T12:00:00Z",
      coverImage: "https://example.com/img.jpg",
      author: { username: "test" },
    })
  ),
}));

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => vi.fn(),
    useParams: () => ({ slug: "test" }),
    useLocation: () => ({ state: null }),
  };
});

describe("Article detail", () => {
  it("renders cover image when coverImage is provided", async () => {
    render(
      <MemoryRouter>
        <Article />
      </MemoryRouter>
    );
    await waitFor(() => {
      const img = document.querySelector("img.article-cover-image");
      expect(img).toBeTruthy();
      expect(img.src).toBe("https://example.com/img.jpg");
    });
  });

  it("does not render cover image when coverImage is absent", async () => {
    const getArticle = (await import("../../services/getArticle")).default;
    getArticle.mockResolvedValueOnce({
      title: "No Cover",
      body: "Hello",
      tagList: [],
      createdAt: "2026-06-10T12:00:00Z",
      updatedAt: "2026-06-12T12:00:00Z",
      coverImage: null,
      author: { username: "test" },
    });

    render(
      <MemoryRouter>
        <Article />
      </MemoryRouter>
    );
    await waitFor(() => {
      const img = document.querySelector("img.article-cover-image");
      expect(img).toBeNull();
    });
  });

  it("displays last edited time when updatedAt differs from createdAt", async () => {
    render(
      <MemoryRouter>
        <Article />
      </MemoryRouter>
    );
    await waitFor(() => {
      const editedText = document.querySelector(".article-stats");
      expect(editedText).toBeTruthy();
      expect(editedText.textContent).toContain("最后编辑于");
    });
  });
});
