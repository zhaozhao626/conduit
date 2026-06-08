import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, it, expect, vi, beforeEach } from "vitest";
import ProfileAbout from "./ProfileAbout";

// Mock getProfile service
vi.mock("../../services/getProfile", () => ({
  default: vi.fn(),
}));

// Mock useAuth
vi.mock("../../context/AuthContext", () => ({
  useAuth: () => ({ headers: { Authorization: "Token test" } }),
}));

import getProfile from "../../services/getProfile";

function renderWithRouter(username = "testuser") {
  return render(
    <MemoryRouter initialEntries={[`/profile/${username}/about`]}>
      <Routes>
        <Route path="profile/:username/about" element={<ProfileAbout />} />
        <Route path="/not-found" element={<div>Not Found</div>} />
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
    renderWithRouter();
    expect(screen.getByText(/Loading.*profile/i)).toBeInTheDocument();
  });

  it("renders bio as markdown when available", async () => {
    getProfile.mockResolvedValue({ bio: "Hello **world**" });
    renderWithRouter();
    await waitFor(() => {
      expect(screen.getByText(/Hello/)).toBeInTheDocument();
    });
  });

  it("shows empty state when bio is null", async () => {
    getProfile.mockResolvedValue({ bio: null });
    renderWithRouter();
    await waitFor(() => {
      expect(
        screen.getByText(/doesn't have an about section/)
      ).toBeInTheDocument();
    });
  });

  it("navigates to /not-found on API error", async () => {
    getProfile.mockRejectedValue(new Error("API Error"));
    renderWithRouter();
    await waitFor(() => {
      expect(screen.getByText(/Not Found/)).toBeInTheDocument();
    });
  });
});
