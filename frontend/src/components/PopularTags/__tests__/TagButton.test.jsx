import { render, screen, fireEvent } from "@testing-library/react";
import { vi } from "vitest";
import TagButton from "../TagButton";

const mockChangeTab = vi.fn();

vi.mock("../../../context/FeedContext", () => ({
  useFeedContext: () => ({ changeTab: mockChangeTab }),
}));

beforeEach(() => {
  mockChangeTab.mockClear();
});

function makeTags(count) {
  return Array.from({ length: count }, (_, i) => `tag-${i}`);
}

describe("TagButton", () => {
  it("adds tag-top5 class to the first 5 tags", () => {
    render(<TagButton tagsList={makeTags(10)} />);
    const buttons = screen.getAllByRole("button");
    for (let i = 0; i < 5; i++) {
      expect(buttons[i]).toHaveClass("tag-top5");
    }
  });

  it("does NOT add tag-top5 class to tags after index 4", () => {
    render(<TagButton tagsList={makeTags(10)} />);
    const buttons = screen.getAllByRole("button");
    for (let i = 5; i < 10; i++) {
      expect(buttons[i]).not.toHaveClass("tag-top5");
    }
  });

  it("all tags retain base classes tag-pill and tag-default", () => {
    render(<TagButton tagsList={makeTags(10)} />);
    const buttons = screen.getAllByRole("button");
    buttons.forEach((btn) => {
      expect(btn).toHaveClass("tag-pill");
      expect(btn).toHaveClass("tag-default");
    });
  });

  it("when fewer than 5 tags exist, all get tag-top5", () => {
    render(<TagButton tagsList={makeTags(3)} />);
    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(3);
    buttons.forEach((btn) => {
      expect(btn).toHaveClass("tag-top5");
    });
  });

  it("clicking a tag triggers changeTab", () => {
    render(<TagButton tagsList={makeTags(1)} />);
    const button = screen.getByRole("button", { name: "tag-0" });
    fireEvent.click(button);
    expect(mockChangeTab).toHaveBeenCalledTimes(1);
  });
});
