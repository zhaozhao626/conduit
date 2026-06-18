import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import LikeButton from "./LikeButton";

vi.mock("../../context/AuthContext", () => ({
  useAuth: () => ({
    headers: { Authorization: "Token test" },
    isAuth: true,
  }),
}));
vi.mock("../../services/toggleCommentLike", () => ({
  default: vi.fn().mockResolvedValue({ id: 1, likeCount: 2, liked: true }),
}));

describe("LikeButton", () => {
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
});
