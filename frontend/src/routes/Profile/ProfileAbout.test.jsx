// @vitest-environment jsdom
import { describe, test, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import ProfileAbout from "./ProfileAbout";

// Mock getProfile service
vi.mock("../../services/getProfile", () => ({
  default: vi.fn(),
}));

// Mock AuthContext
vi.mock("../../context/AuthContext", () => ({
  useAuth: () => ({
    headers: { Authorization: "Token test-token" },
    isAuth: true,
    loggedUser: { username: "testuser" },
  }),
}));

import getProfile from "../../services/getProfile";

function renderAt(username) {
  return render(
    <MemoryRouter initialEntries={[`/profile/${username}/about`]}>
      <Routes>
        <Route path="/profile/:username/about" element={<ProfileAbout />} />
      </Routes>
    </MemoryRouter>
  );
}

describe("ProfileAbout", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("renders loading state initially", () => {
    getProfile.mockReturnValue(new Promise(() => {})); // never resolves
    renderAt("alice");

    expect(screen.getByText(/Loading alice's bio\.\.\./i)).toBeDefined();
  });

  test("renders bio content when profile has bio", async () => {
    getProfile.mockResolvedValue({ bio: "Hello, I am Alice!" });
    renderAt("alice");

    await waitFor(() => {
      expect(screen.getByText("Hello, I am Alice!")).toBeDefined();
    });
  });

  test("renders fallback when bio is null", async () => {
    getProfile.mockResolvedValue({ bio: null });
    renderAt("bob");

    await waitFor(() => {
      expect(
        screen.getByText("bob hasn't added a bio yet.")
      ).toBeDefined();
    });
  });

  test("renders fallback when bio is empty string", async () => {
    getProfile.mockResolvedValue({ bio: "" });
    renderAt("charlie");

    await waitFor(() => {
      expect(
        screen.getByText("charlie hasn't added a bio yet.")
      ).toBeDefined();
    });
  });

  test("renders Markdown content correctly", async () => {
    getProfile.mockResolvedValue({ bio: "**Bold** and *italic*" });
    renderAt("dave");

    await waitFor(() => {
      const bold = screen.getByText("Bold");
      const italic = screen.getByText("italic");
      expect(bold.tagName).toBe("STRONG");
      expect(italic.tagName).toBe("EM");
    });
  });

  test("calls getProfile with correct params", async () => {
    getProfile.mockResolvedValue({ bio: "test bio" });
    renderAt("eve");

    await waitFor(() => {
      expect(getProfile).toHaveBeenCalledWith({
        headers: { Authorization: "Token test-token" },
        username: "eve",
      });
    });
  });
});
