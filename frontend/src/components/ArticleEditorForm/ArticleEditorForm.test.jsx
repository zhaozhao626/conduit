// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ArticleEditorForm from "./ArticleEditorForm";

afterEach(cleanup);

vi.mock("../../context/AuthContext", () => ({
  useAuth: () => ({ isAuth: true, headers: {}, loggedUser: { username: "test" } }),
}));

vi.mock("../../services/setArticle", () => ({
  default: vi.fn(),
}));

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => vi.fn(),
    useParams: () => ({}),
    useLocation: () => ({ state: null }),
  };
});

describe("ArticleEditorForm", () => {
  it("renders cover image URL input", () => {
    render(
      <MemoryRouter>
        <ArticleEditorForm />
      </MemoryRouter>
    );
    expect(screen.getByPlaceholderText(/cover image url/i)).toBeTruthy();
  });

  it("renders Save as Draft button", () => {
    render(
      <MemoryRouter>
        <ArticleEditorForm />
      </MemoryRouter>
    );
    expect(screen.getByText("Save as Draft")).toBeTruthy();
  });

  it("renders Publish Article button for new article", () => {
    render(
      <MemoryRouter>
        <ArticleEditorForm />
      </MemoryRouter>
    );
    expect(screen.getByText("Publish Article")).toBeTruthy();
  });

  it("renders article title input", () => {
    render(
      <MemoryRouter>
        <ArticleEditorForm />
      </MemoryRouter>
    );
    expect(screen.getByPlaceholderText("Article Title")).toBeTruthy();
  });

  it("renders description input", () => {
    render(
      <MemoryRouter>
        <ArticleEditorForm />
      </MemoryRouter>
    );
    expect(screen.getByPlaceholderText("What's this article about?")).toBeTruthy();
  });

  it("renders body textarea", () => {
    render(
      <MemoryRouter>
        <ArticleEditorForm />
      </MemoryRouter>
    );
    expect(screen.getByPlaceholderText("Write your article (in markdown)")).toBeTruthy();
  });
});
