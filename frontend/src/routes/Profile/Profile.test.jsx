/** @vitest-environment jsdom */
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, describe, test, expect, vi } from "vitest";
import Profile from "./Profile";

vi.mock("../../components/AuthorInfo", () => ({
  default: () => <div>Author Info</div>,
}));

// We use a variable to control the mock per-test
let mockLoggedUser = null;

vi.mock("../../context/AuthContext", () => ({
  useAuth: () => ({
    loggedUser: mockLoggedUser,
    isAuth: !!mockLoggedUser,
  }),
}));

afterEach(() => cleanup());

function renderProfile(username, loggedUser) {
  mockLoggedUser = loggedUser;
  return render(
    <MemoryRouter initialEntries={[`/profile/${username}`]}>
      <Routes>
        <Route path="/profile/:username" element={<Profile />}>
          <Route index element={<div>Articles</div>} />
          <Route path="favorites" element={<div>Favorites</div>} />
          <Route path="drafts" element={<div>Drafts</div>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
}

describe("Profile Drafts tab", () => {
  test("shows Drafts tab on own profile", () => {
    renderProfile("alice", { username: "alice" });
    expect(screen.getByText("Drafts")).toBeDefined();
  });

  test("hides Drafts tab on other user profile", () => {
    renderProfile("bob", { username: "alice" });
    expect(screen.queryByText("Drafts")).toBeNull();
  });

  test("hides Drafts tab when not logged in", () => {
    renderProfile("bob", null);
    expect(screen.queryByText("Drafts")).toBeNull();
  });

  test("shows My Articles and Favorited tabs always", () => {
    renderProfile("bob", { username: "alice" });
    expect(screen.getByText("My Articles")).toBeDefined();
    expect(screen.getByText("Favorited Articles")).toBeDefined();
  });
});
