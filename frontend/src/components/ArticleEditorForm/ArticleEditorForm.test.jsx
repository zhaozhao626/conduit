// @vitest-environment jsdom
import { render, screen, cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { vi, describe, it, expect, beforeEach, afterEach } from "vitest";
import ArticleEditorForm from "./ArticleEditorForm";
import setArticle from "../../services/setArticle";

const mockNavigate = vi.fn();
let mockAuthValue = {
  isAuth: true,
  headers: { Authorization: "Token test-token" },
  loggedUser: { username: "testuser" },
};

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
    useParams: () => ({}),
    useLocation: () => ({ state: null }),
  };
});

vi.mock("../../context/AuthContext", () => ({
  useAuth: () => mockAuthValue,
}));

vi.mock("../../services/setArticle", () => ({
  default: vi.fn(),
}));

vi.mock("../../services/getArticle", () => ({
  default: vi.fn(),
}));

describe("ArticleEditorForm", () => {
  beforeEach(() => {
    mockNavigate.mockClear();
    setArticle.mockReset();
  });

  afterEach(() => {
    cleanup();
  });

  it("should render Save as Draft button", () => {
    render(
      <MemoryRouter>
        <ArticleEditorForm />
      </MemoryRouter>,
    );

    expect(screen.getByText("Save as Draft")).toBeInTheDocument();
  });

  it("should render Publish Article button", () => {
    render(
      <MemoryRouter>
        <ArticleEditorForm />
      </MemoryRouter>,
    );

    expect(screen.getByText("Publish Article")).toBeInTheDocument();
  });

  it("should render both buttons with correct types", () => {
    render(
      <MemoryRouter>
        <ArticleEditorForm />
      </MemoryRouter>,
    );

    const draftButton = screen.getByText("Save as Draft");
    const publishButton = screen.getByText("Publish Article");

    expect(draftButton).toHaveAttribute("type", "button");
    expect(publishButton).toHaveAttribute("type", "submit");
  });

  it("should render Save as Draft with outline style", () => {
    render(
      <MemoryRouter>
        <ArticleEditorForm />
      </MemoryRouter>,
    );

    const draftButton = screen.getByText("Save as Draft");
    expect(draftButton).toHaveClass("btn-outline-secondary");
  });

  it("should render Publish Article with primary style", () => {
    render(
      <MemoryRouter>
        <ArticleEditorForm />
      </MemoryRouter>,
    );

    const publishButton = screen.getByText("Publish Article");
    expect(publishButton).toHaveClass("btn-primary");
  });

  it("should call setArticle with status='draft' when clicking Save as Draft", async () => {
    setArticle.mockResolvedValue("test-slug");

    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <ArticleEditorForm />
      </MemoryRouter>,
    );

    const draftButton = screen.getByText("Save as Draft");
    await user.click(draftButton);

    expect(setArticle).toHaveBeenCalledWith(
      expect.objectContaining({ status: "draft" }),
    );
  });
});
