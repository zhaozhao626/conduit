/** @vitest-environment jsdom */
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, describe, test, expect, vi } from "vitest";
import ArticleEditorForm from "./ArticleEditorForm";

// Mock the services
vi.mock("../../services/getArticle", () => ({ default: vi.fn() }));
vi.mock("../../services/setArticle", () => ({
  default: vi.fn(() => Promise.resolve("test-slug")),
}));

// Mock useAuth
vi.mock("../../context/AuthContext", () => ({
  useAuth: () => ({
    isAuth: true,
    headers: { Authorization: "Token test" },
    loggedUser: { username: "testuser" },
  }),
}));

afterEach(() => cleanup());

function renderForm(path = "/editor") {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/editor" element={<ArticleEditorForm />} />
        <Route path="/editor/:slug" element={<ArticleEditorForm />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("ArticleEditorForm", () => {
  test("renders coverImage URL input", () => {
    renderForm();
    const input = screen.getByPlaceholderText(/Cover image URL/i);
    expect(input).toBeDefined();
  });

  test("renders Save as Draft button", () => {
    renderForm();
    const draftBtn = screen.getByText(/Save as Draft/i);
    expect(draftBtn).toBeDefined();
    expect(draftBtn.type).toBe("button");
  });

  test("renders Publish Article button", () => {
    renderForm();
    const publishBtn = screen.getByText(/Publish Article/i);
    expect(publishBtn).toBeDefined();
  });

  test("renders title, description, body, tags, coverImage inputs", () => {
    renderForm();
    expect(screen.getByPlaceholderText(/Article Title/i)).toBeDefined();
    expect(screen.getByPlaceholderText(/What's this article about/i)).toBeDefined();
    expect(screen.getByPlaceholderText(/Cover image URL/i)).toBeDefined();
    expect(screen.getByPlaceholderText(/Write your article/i)).toBeDefined();
    expect(screen.getByPlaceholderText(/Enter tags/i)).toBeDefined();
  });
});
