import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import Profile from "../Profile";

vi.mock("../../../components/AuthorInfo", () => ({
  default: () => <div data-testid="author-info">AuthorInfo</div>,
}));

vi.mock("../../../context/AuthContext", () => ({
  useAuth: () => ({ loggedUser: null }),
}));

function renderProfile(path = "/profile/testuser") {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/profile/:username" element={<Profile />}>
          <Route index element={<div>articles</div>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
}

describe("Profile tab navigation", () => {
  it("renders the About Me tab", () => {
    renderProfile();

    expect(screen.getByText("My Articles")).toBeInTheDocument();
    expect(screen.getByText("Favorited Articles")).toBeInTheDocument();
    expect(screen.getByText("About Me")).toBeInTheDocument();
  });

  it("links the About Me tab to the about child route", () => {
    renderProfile();

    expect(screen.getByText("About Me").closest("a")).toHaveAttribute(
      "href",
      expect.stringContaining("about"),
    );
  });
});
