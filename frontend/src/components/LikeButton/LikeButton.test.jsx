// @vitest-environment jsdom
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { vi, describe, test, expect, beforeEach } from "vitest";
import LikeButton from "./LikeButton";

const mockToggleCommentLike = vi.fn();
let mockIsAuth = true;

vi.mock("../../services/toggleCommentLike", () => ({
  default: (...args) => mockToggleCommentLike(...args),
}));

vi.mock("../../context/AuthContext", () => ({
  useAuth: () => ({
    headers: mockIsAuth ? { Authorization: "Token test" } : null,
    isAuth: mockIsAuth,
  }),
}));

describe("LikeButton", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockIsAuth = true;
  });

  test("displays likeCount", () => {
    render(
      <LikeButton
        liked={false}
        likeCount={5}
        commentId={1}
        slug="test-slug"
        onUpdate={() => {}}
      />,
    );

    expect(screen.getByText(/5/)).toBeTruthy();
  });

  test("has active class when liked", () => {
    const { container } = render(
      <LikeButton
        liked={true}
        likeCount={1}
        commentId={1}
        slug="test-slug"
        onUpdate={() => {}}
      />,
    );

    expect(container.querySelector(".active")).toBeTruthy();
  });

  test("does not have active class when not liked", () => {
    const { container } = render(
      <LikeButton
        liked={false}
        likeCount={0}
        commentId={1}
        slug="test-slug"
        onUpdate={() => {}}
      />,
    );

    expect(container.querySelector(".active")).toBeNull();
  });

  test("calls toggleCommentLike on click and triggers onUpdate", async () => {
    const onUpdate = vi.fn();
    mockToggleCommentLike.mockResolvedValue({
      id: 1,
      liked: true,
      likeCount: 2,
    });

    render(
      <LikeButton
        liked={false}
        likeCount={1}
        commentId={1}
        slug="test-slug"
        onUpdate={onUpdate}
      />,
    );

    const button = screen.getByRole("button");
    fireEvent.click(button);

    await waitFor(() => {
      expect(mockToggleCommentLike).toHaveBeenCalledWith({
        commentId: 1,
        liked: false,
        headers: { Authorization: "Token test" },
        slug: "test-slug",
      });
      expect(onUpdate).toHaveBeenCalled();
    });
  });

  test("shows alert when not authenticated", () => {
    mockIsAuth = false;
    const alertSpy = vi.spyOn(window, "alert").mockImplementation(() => {});

    render(
      <LikeButton
        liked={false}
        likeCount={0}
        commentId={1}
        slug="test-slug"
        onUpdate={() => {}}
      />,
    );

    const button = screen.getByRole("button");
    fireEvent.click(button);

    expect(alertSpy).toHaveBeenCalledWith("You need to login first");
    expect(mockToggleCommentLike).not.toHaveBeenCalled();

    alertSpy.mockRestore();
  });
});
