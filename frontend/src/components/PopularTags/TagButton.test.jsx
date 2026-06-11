// @vitest-environment jsdom
import { describe, test, expect, vi, afterEach } from "vitest";
import { render, cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import TagButton from "./TagButton";

afterEach(() => {
  cleanup();
});

vi.mock("../../context/FeedContext", () => ({
  useFeedContext: () => ({
    changeTab: vi.fn(),
    tabName: "global",
    tagName: "",
  }),
}));

function renderWithTags(count) {
  const tags = Array.from({ length: count }, (_, i) => `tag-${i}`);
  return render(
    <MemoryRouter>
      <TagButton tagsList={tags} />
    </MemoryRouter>
  );
}

describe("TagButton - tag-top class", () => {
  test("first 5 tags have tag-top class", () => {
    renderWithTags(10);
    const buttons = document.querySelectorAll("button.tag-pill");
    for (let i = 0; i < 5; i++) {
      expect(buttons[i].classList.contains("tag-top")).toBe(true);
    }
  });

  test("tags after the first 5 do not have tag-top class", () => {
    renderWithTags(10);
    const buttons = document.querySelectorAll("button.tag-pill");
    for (let i = 5; i < 10; i++) {
      expect(buttons[i].classList.contains("tag-top")).toBe(false);
    }
  });
});

describe("TagButton - tag limit", () => {
  test("renders at most 50 tags", () => {
    renderWithTags(60);
    const buttons = document.querySelectorAll("button.tag-pill");
    expect(buttons.length).toBe(50);
  });
});
