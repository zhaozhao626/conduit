// @vitest-environment jsdom
import { render, screen, cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { vi, describe, it, expect, afterEach } from "vitest";
import Profile from "./Profile";

const mockAuthValue = (username) => ({
  isAuth: true,
  headers: { Authorization: "Token test-token" },
  loggedUser: { username },
});

vi.mock("../../components/AuthorInfo", () => ({
  default: () => <div data-testid="author-info">Author Info</div>,
}));

vi.mock("../../context/AuthContext", () => ({
  useAuth: vi.fn(),
}));

// We need to import the mock to control it
import { useAuth } from "../../context/AuthContext";

describe("Profile - Drafts Tab", () => {
  afterEach(() => {
    cleanup();
  });

  it("should show Drafts tab when viewing own profile", () => {
    useAuth.mockReturnValue(mockAuthValue("testuser"));

    render(
      <MemoryRouter initialEntries={["/profile/testuser"]}>
        <Routes>
          <Route path="/profile/:username" element={<Profile />}>
            <Route index element={<div>articles</div>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText("Drafts")).toBeInTheDocument();
  });

  it("should not show Drafts tab when viewing other user's profile", () => {
    useAuth.mockReturnValue(mockAuthValue("currentuser"));

    render(
      <MemoryRouter initialEntries={["/profile/otheruser"]}>
        <Routes>
          <Route path="/profile/:username" element={<Profile />}>
            <Route index element={<div>articles</div>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.queryByText("Drafts")).not.toBeInTheDocument();
  });

  it("should show My Articles and Favorited Articles tabs", () => {
    useAuth.mockReturnValue(mockAuthValue("testuser"));

    render(
      <MemoryRouter initialEntries={["/profile/testuser"]}>
        <Routes>
          <Route path="/profile/:username" element={<Profile />}>
            <Route index element={<div>articles</div>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText("My Articles")).toBeInTheDocument();
    expect(screen.getByText("Favorited Articles")).toBeInTheDocument();
  });
});
