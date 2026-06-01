import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import ProfileAbout from "../ProfileAbout";

const mockGetProfile = vi.fn();

vi.mock("../../../services/getProfile", () => ({
  default: (...args) => mockGetProfile(...args),
}));

vi.mock("../../../context/AuthContext", () => ({
  useAuth: () => ({ headers: { Authorization: "Token test" } }),
}));

function renderProfileAbout(path = "/profile/testuser/about") {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/profile/:username/about" element={<ProfileAbout />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("ProfileAbout", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("renders user bio as markdown", async () => {
    mockGetProfile.mockResolvedValue({ bio: "Hello **world**" });

    renderProfileAbout();

    await waitFor(() => {
      expect(screen.getByText("world")).toBeInTheDocument();
    });
    expect(screen.getByText("world").tagName).toBe("STRONG");
  });

  it("renders fallback when bio is empty", async () => {
    mockGetProfile.mockResolvedValue({ bio: "" });

    renderProfileAbout();

    await waitFor(() => {
      expect(screen.getByText("No bio provided.")).toBeInTheDocument();
    });
  });

  it("shows loading state while fetching", () => {
    mockGetProfile.mockReturnValue(new Promise(() => {}));

    renderProfileAbout();

    expect(screen.getByText(/Loading testuser/)).toBeInTheDocument();
  });
});
