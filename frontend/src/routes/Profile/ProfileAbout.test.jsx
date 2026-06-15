import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { vi } from "vitest";
import ProfileAbout from "./ProfileAbout";

// Mock getProfile service
vi.mock("../../services/getProfile", () => ({
  default: vi.fn(),
}));

// Mock useAuth
vi.mock("../../context/AuthContext", () => ({
  useAuth: () => ({
    headers: { Authorization: "Token test" },
  }),
}));

import getProfile from "../../services/getProfile";

const renderWithRouter = (ui, { initialEntries = ["/profile/testuser/about"] } = {}) => {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <Routes>
        <Route path="/profile/:username/about" element={ui} />
      </Routes>
    </MemoryRouter>
  );
};

describe("ProfileAbout", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders bio when profile has bio", async () => {
    getProfile.mockResolvedValue({ bio: "Hello **world**" });

    renderWithRouter(<ProfileAbout />);

    await waitFor(() => {
      expect(screen.getByText(/Hello/)).toBeInTheDocument();
    });
  });

  it("shows 'No bio available.' when bio is empty string", async () => {
    getProfile.mockResolvedValue({ bio: "" });

    renderWithRouter(<ProfileAbout />);

    await waitFor(() => {
      expect(screen.getByText("No bio available.")).toBeInTheDocument();
    });
  });

  it("shows 'No bio available.' when bio is null", async () => {
    getProfile.mockResolvedValue({ bio: null });

    renderWithRouter(<ProfileAbout />);

    await waitFor(() => {
      expect(screen.getByText("No bio available.")).toBeInTheDocument();
    });
  });

  it("shows loading state initially", () => {
    getProfile.mockReturnValue(new Promise(() => {})); // Never resolves

    renderWithRouter(<ProfileAbout />);

    expect(screen.getByText("Loading profile...")).toBeInTheDocument();
  });
});
