import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, it, expect, vi } from "vitest";
import ProfileAboutMe from "./ProfileAboutMe";

// Mock dependencies
vi.mock("../../context/AuthContext", () => ({
  useAuth: () => ({ headers: {} }),
}));

vi.mock("../../services/getProfile", () => ({
  default: vi.fn(),
}));

import getProfile from "../../services/getProfile";

function renderWithRouter(ui, { initialEntries = ["/profile/testuser/about"] } = {}) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <Routes>
        <Route path="/profile/:username/about" element={ui} />
      </Routes>
    </MemoryRouter>
  );
}

describe("ProfileAboutMe", () => {
  it("renders bio when profile has bio", async () => {
    getProfile.mockResolvedValue({ bio: "Hello **world**" });

    renderWithRouter(<ProfileAboutMe />);

    await waitFor(() => {
      expect(screen.getByText(/Hello/)).toBeInTheDocument();
    });
  });

  it("shows fallback when bio is empty", async () => {
    getProfile.mockResolvedValue({ bio: "" });

    renderWithRouter(<ProfileAboutMe />);

    await waitFor(() => {
      expect(screen.getByText(/hasn't added a bio yet/)).toBeInTheDocument();
    });
  });

  it("shows fallback when bio is null", async () => {
    getProfile.mockResolvedValue({ bio: null });

    renderWithRouter(<ProfileAboutMe />);

    await waitFor(() => {
      expect(screen.getByText(/hasn't added a bio yet/)).toBeInTheDocument();
    });
  });

  it("shows loading state initially", () => {
    getProfile.mockReturnValue(new Promise(() => {})); // never resolves

    renderWithRouter(<ProfileAboutMe />);

    expect(screen.getByText(/Loading/)).toBeInTheDocument();
  });
});
