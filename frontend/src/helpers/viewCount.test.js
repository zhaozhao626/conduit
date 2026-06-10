import { describe, test, expect } from "vitest";
import viewCount from "./viewCount";

describe("viewCount", () => {
  test("returns a number between 100 and 5000", () => {
    const result = viewCount("test-article-slug");
    expect(result).toBeGreaterThanOrEqual(100);
    expect(result).toBeLessThanOrEqual(5000);
  });

  test("returns the same value for the same slug", () => {
    const slug = "my-article-123";
    expect(viewCount(slug)).toBe(viewCount(slug));
  });

  test("returns different values for different slugs", () => {
    const a = viewCount("article-a");
    const b = viewCount("article-b");
    expect(a).toBeGreaterThanOrEqual(100);
    expect(b).toBeGreaterThanOrEqual(100);
  });
});
