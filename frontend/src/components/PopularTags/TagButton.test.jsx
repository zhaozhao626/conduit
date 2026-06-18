// @vitest-environment jsdom
import { render } from "@testing-library/react";
import { vi, describe, it, expect } from "vitest";

// Mock FeedContext
const mockChangeTab = vi.fn();
vi.mock("../../context/FeedContext", () => ({
  useFeedContext: () => ({ changeTab: mockChangeTab, tabName: "tag", tagName: "" }),
}));

import TagButton from "./TagButton";

describe("TagButton", () => {
  it("adds tag-top class to first 5 tags", () => {
    const tags = ["a", "b", "c", "d", "e", "f", "g"];
    const { container } = render(<TagButton tagsList={tags} />);
    const buttons = container.querySelectorAll("button");
    for (let i = 0; i < 5; i++) {
      expect(buttons[i].className).toContain("tag-top");
    }
  });

  it("does not add tag-top class to 6th tag and beyond", () => {
    const tags = ["a", "b", "c", "d", "e", "f", "g"];
    const { container } = render(<TagButton tagsList={tags} />);
    const buttons = container.querySelectorAll("button");
    expect(buttons[5].className).not.toContain("tag-top");
    expect(buttons[6].className).not.toContain("tag-top");
  });

  it("renders at most 50 tags", () => {
    const tags = Array.from({ length: 60 }, (_, i) => `tag-${i}`);
    const { container } = render(<TagButton tagsList={tags} />);
    const buttons = container.querySelectorAll("button");
    expect(buttons.length).toBe(50);
  });
});
