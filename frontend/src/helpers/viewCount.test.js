import { describe, expect, it } from "vitest";
import viewCount from "./viewCount";

describe("viewCount", () => {
  it("returns a positive number for valid slug", () => {
    const result = viewCount("test-article-slug");
    expect(result).toBeGreaterThan(0);
  });

  it("returns consistent results for the same slug", () => {
    const first = viewCount("my-article");
    const second = viewCount("my-article");
    expect(first).toBe(second);
  });

  it("returns different results for different slugs", () => {
    const first = viewCount("article-one");
    const second = viewCount("article-two");
    expect(first).not.toBe(second);
  });

  it("returns 0 for empty slug", () => {
    expect(viewCount("")).toBe(0);
  });

  it("returns 0 for null/undefined slug", () => {
    expect(viewCount(null)).toBe(0);
    expect(viewCount(undefined)).toBe(0);
  });

  it("returns value in expected range (100-99999)", () => {
    const result = viewCount("some-article");
    expect(result).toBeGreaterThanOrEqual(100);
    expect(result).toBeLessThanOrEqual(99999);
  });
});
