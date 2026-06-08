// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import LikeButton from "./LikeButton";

const mockUseAuth = vi.fn();
vi.mock("../../context/AuthContext", () => ({
  useAuth: (...args) => mockUseAuth(...args),
}));
vi.mock("../../services/toggleCommentLike", () => ({
  default: vi.fn().mockResolvedValue({ id: 1, likeCount: 2, liked: true }),
}));

describe("LikeButton", () => {
  beforeEach(() => {
    mockUseAuth.mockReturnValue({
      headers: { Authorization: "Token test" },
      isAuth: true,
    });
  });

  it("renders like count", () => {
    render(<LikeButton liked={false} likeCount={5} handler={() => {}} slug="test" commentId={1} />);
    expect(screen.getByText(/5/)).toBeTruthy();
  });

  it("applies active class when liked", () => {
    const { container } = render(<LikeButton liked={true} likeCount={3} handler={() => {}} slug="test" commentId={1} />);
    expect(container.querySelector(".active")).toBeTruthy();
  });

  it("does not apply active class when not liked", () => {
    const { container } = render(<LikeButton liked={false} likeCount={3} handler={() => {}} slug="test" commentId={1} />);
    expect(container.querySelector(".active")).toBeNull();
  });

  it("shows alert when not authenticated and clicked", () => {
    mockUseAuth.mockReturnValue({
      headers: {},
      isAuth: false,
    });
    const alertSpy = vi.spyOn(window, "alert").mockImplementation(() => {});
    render(<LikeButton liked={false} likeCount={0} handler={() => {}} slug="test" commentId={1} />);
    const button = screen.getByRole("button");
    fireEvent.click(button);
    expect(alertSpy).toHaveBeenCalledWith("You need to login first");
    alertSpy.mockRestore();
  });
});
