// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Profile from "./Profile";

afterEach(cleanup);

vi.mock("../../components/AuthorInfo", () => ({
  default: () => <div>Author Info</div>,
}));
vi.mock("../../components/ContainerRow", () => ({
  default: ({ children }) => <div>{children}</div>,
}));

const { mockUseAuth } = vi.hoisted(() => ({
  mockUseAuth: vi.fn(() => ({
    isAuth: true,
    loggedUser: { username: "testuser" },
  })),
}));

vi.mock("../../context/AuthContext", () => ({
  useAuth: mockUseAuth,
}));

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useLocation: () => ({ state: null }),
    useParams: () => ({ username: "testuser" }),
    Outlet: () => <div>Outlet</div>,
  };
});

describe("Profile Drafts Tab", () => {
  it("shows Drafts tab when viewing own profile", () => {
    mockUseAuth.mockReturnValue({
      isAuth: true,
      loggedUser: { username: "testuser" },
    });
    render(
      <MemoryRouter>
        <Profile />
      </MemoryRouter>
    );
    expect(screen.getByText("Drafts")).toBeTruthy();
  });

  it("hides Drafts tab when viewing other profile", () => {
    mockUseAuth.mockReturnValue({
      isAuth: true,
      loggedUser: { username: "otheruser" },
    });
    render(
      <MemoryRouter>
        <Profile />
      </MemoryRouter>
    );
    expect(screen.queryByText("Drafts")).toBeNull();
  });

  it("shows My Articles and Favorited Articles tabs", () => {
    mockUseAuth.mockReturnValue({
      isAuth: true,
      loggedUser: { username: "testuser" },
    });
    render(
      <MemoryRouter>
        <Profile />
      </MemoryRouter>
    );
    expect(screen.getByText("My Articles")).toBeTruthy();
    expect(screen.getByText("Favorited Articles")).toBeTruthy();
  });
});
