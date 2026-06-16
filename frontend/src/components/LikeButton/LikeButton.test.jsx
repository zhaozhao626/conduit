import { describe, test, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import LikeButton from "./LikeButton";

// @vitest-environment jsdom
vi.mock("../../context/AuthContext", () => ({
  useAuth: vi.fn(),
}));
vi.mock("../../services/toggleCommentLike");

import { useAuth } from "../../context/AuthContext";
import toggleCommentLike from "../../services/toggleCommentLike";

describe("LikeButton", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("renders like count", () => {
    useAuth.mockReturnValue({ headers: {}, isAuth: true });
    render(<LikeButton liked={false} likeCount={5} handler={() => {}} slug="test" commentId={1} />);
    expect(screen.getByText("(5)")).toBeDefined();
  });

  test("applies active class when liked", () => {
    useAuth.mockReturnValue({ headers: {}, isAuth: true });
    const { container } = render(
      <LikeButton liked={true} likeCount={1} handler={() => {}} slug="test" commentId={1} />
    );
    expect(container.querySelector(".active")).toBeDefined();
  });

  test("does not apply active class when not liked", () => {
    useAuth.mockReturnValue({ headers: {}, isAuth: true });
    const { container } = render(
      <LikeButton liked={false} likeCount={0} handler={() => {}} slug="test" commentId={1} />
    );
    expect(container.querySelector(".active")).toBeNull();
  });

  test("shows alert when not authenticated and clicked", () => {
    useAuth.mockReturnValue({ headers: {}, isAuth: false });
    const alertSpy = vi.spyOn(window, "alert").mockImplementation(() => {});
    render(<LikeButton liked={false} likeCount={0} handler={() => {}} slug="test" commentId={1} />);
    fireEvent.click(screen.getByRole("button"));
    expect(alertSpy).toHaveBeenCalledWith("You need to login first");
    alertSpy.mockRestore();
  });

  test("calls toggleCommentLike and handler when authenticated", async () => {
    useAuth.mockReturnValue({ headers: { Authorization: "Token xxx" }, isAuth: true });
    const mockHandler = vi.fn();
    toggleCommentLike.mockResolvedValue({ id: 1, liked: true, likeCount: 1 });

    render(<LikeButton liked={false} likeCount={0} handler={mockHandler} slug="test" commentId={1} />);
    fireEvent.click(screen.getByRole("button"));

    await waitFor(() => {
      expect(toggleCommentLike).toHaveBeenCalledWith({
        slug: "test",
        commentId: 1,
        liked: false,
        headers: { Authorization: "Token xxx" },
      });
      expect(mockHandler).toHaveBeenCalledWith({ id: 1, liked: true, likeCount: 1 });
    });
  });

  test("handles API error gracefully", async () => {
    useAuth.mockReturnValue({ headers: { Authorization: "Token xxx" }, isAuth: true });
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    toggleCommentLike.mockRejectedValue(new Error("Network error"));

    render(<LikeButton liked={false} likeCount={0} handler={() => {}} slug="test" commentId={1} />);
    fireEvent.click(screen.getByRole("button"));

    await waitFor(() => {
      expect(consoleSpy).toHaveBeenCalled();
    });
    consoleSpy.mockRestore();
  });
});
