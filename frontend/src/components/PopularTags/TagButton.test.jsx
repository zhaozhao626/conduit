import { render, screen } from "@testing-library/react";
import TagButton from "./TagButton";

vi.mock("../../context/FeedContext", () => ({
  useFeedContext: () => ({ changeTab: vi.fn() }),
}));

describe("TagButton", () => {
  it("前 5 个标签获得 tag-highlighted class 和 ion-pound 图标", () => {
    const tags = ["a", "b", "c", "d", "e", "f", "g"];
    render(<TagButton tagsList={tags} />);

    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(7);

    for (let i = 0; i < 5; i++) {
      expect(buttons[i]).toHaveClass("tag-highlighted");
      expect(buttons[i].querySelector("i.ion-pound")).toBeTruthy();
    }

    for (let i = 5; i < 7; i++) {
      expect(buttons[i]).not.toHaveClass("tag-highlighted");
      expect(buttons[i].querySelector("i.ion-pound")).toBeNull();
    }
  });

  it("标签数不足 5 个时全部获得 highlight", () => {
    const tags = ["x", "y"];
    render(<TagButton tagsList={tags} />);

    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(2);

    buttons.forEach((btn) => {
      expect(btn).toHaveClass("tag-highlighted");
      expect(btn.querySelector("i.ion-pound")).toBeTruthy();
    });
  });

  it("无排序行为——渲染顺序与传入顺序一致", () => {
    const tags = ["z", "a", "b", "c", "d", "e"];
    render(<TagButton tagsList={tags} />);

    const buttons = screen.getAllByRole("button");
    tags.forEach((name, i) => {
      expect(buttons[i]).toHaveTextContent(name);
    });
  });

  it("最多渲染 50 个标签", () => {
    const tags = Array.from({ length: 55 }, (_, i) => `tag${i}`);
    render(<TagButton tagsList={tags} />);

    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(50);
  });
});
