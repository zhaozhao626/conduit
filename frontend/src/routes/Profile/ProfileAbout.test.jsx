import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, it, expect, vi, beforeEach } from "vitest";
import ProfileAbout from "./ProfileAbout";

// Mock getProfile service
vi.mock("../../services/getProfile", () => ({
  default: vi.fn(),
}));

// Mock AuthContext
vi.mock("../../context/AuthContext", () => ({
  useAuth: () => ({ headers: { Authorization: "Token test" } }),
}));

import getProfile from "../../services/getProfile";

function renderProfileAbout(username = "testuser") {
  return render(
    <MemoryRouter initialEntries={[`/profile/${username}/about`]}>
      <Routes>
        <Route path="profile/:username/about" element={<ProfileAbout />} />
      </Routes>
    </MemoryRouter>
  );
}

describe("ProfileAbout", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("shows loading state initially", () => {
    getProfile.mockReturnValue(new Promise(() => {})); // never resolves
    renderProfileAbout();
    expect(screen.getByText(/Loading.*profile/)).toBeInTheDocument();
  });

  it("renders bio when profile has bio", async () => {
    getProfile.mockResolvedValue({
      bio: "Hello, I am a developer!",
      image: null,
      username: "testuser",
    });
    renderProfileAbout();
    await waitFor(() => {
      expect(
        screen.getByText("Hello, I am a developer!")
      ).toBeInTheDocument();
    });
  });

  it("shows empty state when bio is null", async () => {
    getProfile.mockResolvedValue({ bio: null, image: null, username: "testuser" });
    renderProfileAbout();
    await waitFor(() => {
      expect(
        screen.getByText("testuser hasn't written a bio yet.")
      ).toBeInTheDocument();
    });
  });
});
