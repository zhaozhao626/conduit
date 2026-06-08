// @vitest-environment jsdom
import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("../../context/FeedContext", () => ({
  useFeedContext: () => ({ changeTab: vi.fn() }),
}));

import TagButton from "./TagButton";

const tags = ["tag1", "tag2", "tag3", "tag4", "tag5", "tag6", "tag7", "tag8", "tag9", "tag10"];

describe("TagButton top-5 tagging", () => {
  beforeEach(() => {
    cleanup();
  });

  it("AC-1: first 5 tags should have tag-top5 class", () => {
    render(<TagButton tagsList={tags} />);
    const buttons = screen.getAllByRole("button");
    expect(buttons.length).toBe(10);
    for (let i = 0; i < 5; i++) {
      expect(buttons[i].className).toContain("tag-top5");
    }
  });

  it("AC-2: 6th and later tags should NOT have tag-top5 class", () => {
    render(<TagButton tagsList={tags} />);
    const buttons = screen.getAllByRole("button");
    expect(buttons.length).toBe(10);
    for (let i = 5; i < buttons.length; i++) {
      expect(buttons[i].className).not.toContain("tag-top5");
    }
  });

  it("AC-3: first 5 buttons should contain ion-pound <i> element", () => {
    render(<TagButton tagsList={tags} />);
    const buttons = screen.getAllByRole("button");
    expect(buttons.length).toBe(10);
    for (let i = 0; i < 5; i++) {
      const icon = buttons[i].querySelector("i.ion-pound");
      expect(icon).not.toBeNull();
    }
  });

  it("AC-4: 6th and later buttons should NOT contain ion-pound <i> element", () => {
    render(<TagButton tagsList={tags} />);
    const buttons = screen.getAllByRole("button");
    expect(buttons.length).toBe(10);
    for (let i = 5; i < buttons.length; i++) {
      const icon = buttons[i].querySelector("i.ion-pound");
      expect(icon).toBeNull();
    }
  });

  it("AC-5: first 5 buttons innerText should still be the tag name", () => {
    render(<TagButton tagsList={tags} />);
    const buttons = screen.getAllByRole("button");
    expect(buttons.length).toBe(10);
    for (let i = 0; i < 5; i++) {
      expect(buttons[i].textContent).toBe(tags[i]);
    }
  });
});
