import { describe, it, expect } from "vitest";
import { isHotTag, getTagClassName, getTagDisplayName } from "./tagHotClass";

describe("isHotTag", () => {
  it("returns true for index 0-4", () => {
    for (let i = 0; i < 5; i++) expect(isHotTag(i)).toBe(true);
  });
  it("returns false for index >= 5", () => {
    expect(isHotTag(5)).toBe(false);
    expect(isHotTag(10)).toBe(false);
  });
});

describe("getTagClassName", () => {
  it("adds tag-hot class for hot tags", () => {
    expect(getTagClassName(0)).toContain("tag-hot");
  });
  it("does not add tag-hot for non-hot tags", () => {
    expect(getTagClassName(5)).not.toContain("tag-hot");
  });
});

describe("getTagDisplayName", () => {
  it("prepends fire emoji for hot tags", () => {
    expect(getTagDisplayName(0, "react")).toBe("🔥 react");
  });
  it("returns plain name for non-hot tags", () => {
    expect(getTagDisplayName(5, "react")).toBe("react");
  });
});
