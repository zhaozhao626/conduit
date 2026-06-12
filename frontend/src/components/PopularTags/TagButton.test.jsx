import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import TagButton from "./TagButton";

// Mock the FeedContext
vi.mock("../../context/FeedContext", () => ({
  useFeedContext: () => ({
    changeTab: vi.fn(),
  }),
}));

describe("TagButton", () => {
  const mockTags = [
    "javascript",
    "react",
    "css",
    "html",
    "node",
    "python",
    "git",
  ];

  it("renders all tags up to 50", () => {
    render(<TagButton tagsList={mockTags} />);
    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(7);
  });

  it("adds tag-top class to first 5 tags", () => {
    render(<TagButton tagsList={mockTags} />);
    const buttons = screen.getAllByRole("button");

    // First 5 should have tag-top class
    for (let i = 0; i < 5; i++) {
      expect(buttons[i].className).toContain("tag-top");
    }
  });

  it("does not add tag-top class to tags after the first 5", () => {
    render(<TagButton tagsList={mockTags} />);
    const buttons = screen.getAllByRole("button");

    // Tags after index 5 should not have tag-top class
    for (let i = 5; i < buttons.length; i++) {
      expect(buttons[i].className).not.toContain("tag-top");
    }
  });

  it("limits rendering to 50 tags", () => {
    const manyTags = Array.from({ length: 100 }, (_, i) => `tag-${i}`);
    render(<TagButton tagsList={manyTags} />);
    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(50);
  });
});
