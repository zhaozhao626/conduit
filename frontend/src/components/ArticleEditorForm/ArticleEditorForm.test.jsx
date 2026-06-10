// @vitest-environment jsdom
import { it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ArticleEditorForm from "./ArticleEditorForm";

vi.mock("../../context/AuthContext", () => ({
  useAuth: () => ({
    headers: { Authorization: "Token test" },
    isAuth: true,
    loggedUser: { username: "testuser" },
  }),
  default: ({ children }) => children,
}));

vi.mock("../../services/setArticle", () => ({
  default: vi.fn(() => Promise.resolve("test-slug")),
}));

vi.mock("../../services/getArticle", () => ({
  default: vi.fn(() =>
    Promise.resolve({
      title: "Existing",
      description: "Desc",
      body: "Body",
      tagList: [],
      coverImage: "https://example.com/cover.jpg",
      author: { username: "testuser" },
    }),
  ),
}));

it("should render a coverImage URL input field", () => {
  const { container } = render(
    <MemoryRouter>
      <ArticleEditorForm />
    </MemoryRouter>,
  );

  const coverInput = container.querySelector('input[name="coverImage"]');

  expect(coverInput).not.toBeNull();
  expect(coverInput.type).toBe("url");
  expect(coverInput.placeholder).toBe("Cover Image URL");
});

it("should render the coverImage input between description and body", () => {
  const { container } = render(
    <MemoryRouter>
      <ArticleEditorForm />
    </MemoryRouter>,
  );

  const inputs = container.querySelectorAll("input, textarea");
  const names = Array.from(inputs).map((el) => el.name);

  const descIndex = names.indexOf("description");
  const coverIndex = names.indexOf("coverImage");
  const bodyIndex = names.indexOf("body");

  expect(coverIndex).toBeGreaterThan(descIndex);
  expect(coverIndex).toBeLessThan(bodyIndex);
});

it("should have empty coverImage by default", () => {
  const { container } = render(
    <MemoryRouter>
      <ArticleEditorForm />
    </MemoryRouter>,
  );

  const coverInput = container.querySelector('input[name="coverImage"]');

  expect(coverInput.value).toBe("");
});
