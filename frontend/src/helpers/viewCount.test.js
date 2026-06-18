import { describe, it, expect } from "vitest";
import viewCount from "./viewCount";

describe("viewCount", () => {
  it("returns a positive number for a valid slug", () => {
    expect(viewCount("my-article-slug")).toBeGreaterThan(0);
  });

  it("returns the same value for the same slug", () => {
    const a = viewCount("consistent-slug");
    const b = viewCount("consistent-slug");
    expect(a).toBe(b);
  });

  it("returns different values for different slugs", () => {
    const a = viewCount("slug-one");
    const b = viewCount("slug-two");
    expect(a).not.toBe(b);
  });

  it("returns 0 for empty string", () => {
    expect(viewCount("")).toBe(0);
  });

  it("returns 0 for null", () => {
    expect(viewCount(null)).toBe(0);
  });

  it("returns 0 for undefined", () => {
    expect(viewCount(undefined)).toBe(0);
  });
});
