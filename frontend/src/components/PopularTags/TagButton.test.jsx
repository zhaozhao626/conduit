// @vitest-environment jsdom
import { describe, test, expect, vi, beforeEach } from "vitest";
import { render, cleanup } from "@testing-library/react";
import TagButton from "./TagButton";

// Mock FeedContext
vi.mock("../../context/FeedContext", () => ({
  useFeedContext: () => ({
    changeTab: vi.fn(),
  }),
}));

beforeEach(() => {
  cleanup();
});

describe("TagButton - top 5 visual marking", () => {
  test("first 5 tags have numbered badge", () => {
    const tags = ["javascript", "react", "node", "python", "css", "html", "vue"];
    const { container } = render(<TagButton tagsList={tags} />);

    const badges = container.querySelectorAll(".tag-badge");
    expect(badges.length).toBe(5);
    expect(badges[0].textContent).toBe("1");
    expect(badges[1].textContent).toBe("2");
    expect(badges[2].textContent).toBe("3");
    expect(badges[3].textContent).toBe("4");
    expect(badges[4].textContent).toBe("5");
  });

  test("tags after the first 5 do not have badge", () => {
    const tags = ["javascript", "react", "node", "python", "css", "html", "vue"];
    const { container } = render(<TagButton tagsList={tags} />);

    const buttons = container.querySelectorAll("button.tag-pill");
    expect(buttons.length).toBe(7);
    // 6th button should not have a .tag-badge child
    const sixthButton = buttons[5];
    expect(sixthButton.querySelector(".tag-badge")).toBeNull();
  });

  test("when fewer than 5 tags, all have badges", () => {
    const tags = ["react", "vue", "angular"];
    const { container } = render(<TagButton tagsList={tags} />);

    const badges = container.querySelectorAll(".tag-badge");
    expect(badges.length).toBe(3);
  });

  test("renders all tags as buttons", () => {
    const tags = ["a", "b", "c"];
    const { container } = render(<TagButton tagsList={tags} />);

    const buttons = container.querySelectorAll("button.tag-pill");
    expect(buttons.length).toBe(3);
  });
});
