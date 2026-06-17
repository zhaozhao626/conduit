// @vitest-environment jsdom
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import LikeButton from "./LikeButton";

vi.mock("../../context/AuthContext", () => ({
  useAuth: vi.fn(),
}));

vi.mock("../../services/toggleCommentLike", () => ({
  default: vi.fn(),
}));

import { useAuth } from "../../context/AuthContext";
import toggleCommentLike from "../../services/toggleCommentLike";

describe("LikeButton", () => {
  it("renders like count", () => {
    useAuth.mockReturnValue({
      headers: {},
      isAuth: true,
    });

    render(<LikeButton liked={false} likeCount={5} handler={() => {}} slug="test" commentId={1} />);

    expect(screen.getByText("(5)")).toBeDefined();
  });

  it("applies active class when liked", () => {
    useAuth.mockReturnValue({
      headers: {},
      isAuth: true,
    });

    render(<LikeButton liked={true} likeCount={1} handler={() => {}} slug="test" commentId={1} />);

    const button = screen.getByRole("button");
    expect(button.className).toContain("active");
  });

  it("does not apply active class when not liked", () => {
    useAuth.mockReturnValue({
      headers: {},
      isAuth: true,
    });

    render(<LikeButton liked={false} likeCount={0} handler={() => {}} slug="test" commentId={1} />);

    const button = screen.getByRole("button");
    expect(button.className).not.toContain("active");
  });

  it("shows alert when not authenticated and clicked", () => {
    const alertSpy = vi.spyOn(window, "alert").mockImplementation(() => {});
    useAuth.mockReturnValue({
      headers: {},
      isAuth: false,
    });

    render(<LikeButton liked={false} likeCount={0} handler={() => {}} slug="test" commentId={1} />);

    const button = screen.getByRole("button");
    fireEvent.click(button);

    expect(alertSpy).toHaveBeenCalledWith("You need to login first");
    alertSpy.mockRestore();
  });

  it("calls toggleCommentLike when authenticated and clicked", async () => {
    const mockHandler = vi.fn();
    const mockComment = { id: 1, liked: true, likeCount: 1 };

    useAuth.mockReturnValue({
      headers: { Authorization: "Token test" },
      isAuth: true,
    });

    toggleCommentLike.mockResolvedValue(mockComment);

    render(
      <LikeButton
        liked={false}
        likeCount={0}
        handler={mockHandler}
        slug="test"
        commentId={1}
      />,
    );

    const button = screen.getByRole("button");
    fireEvent.click(button);

    await vi.waitFor(() => {
      expect(toggleCommentLike).toHaveBeenCalledWith({
        slug: "test",
        commentId: 1,
        liked: false,
        headers: { Authorization: "Token test" },
      });
      expect(mockHandler).toHaveBeenCalledWith(mockComment);
    });
  });
});
