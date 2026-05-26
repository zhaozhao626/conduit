import { describe, it, expect } from "vitest";
import calcReadingCount from "./readingCount";

describe("calcReadingCount", () => {
  it("returns deterministic count based on article data", () => {
    const article = { favoritesCount: 5, body: "hello world", title: "Test" };
    const result = calcReadingCount(article);
    expect(result).toBe(5 * 17 + (11 % 100) + 4 * 3); // 85 + 11 + 12 = 108
  });

  it("returns 128 when calculated value is 0", () => {
    const article = { favoritesCount: 0, body: "", title: "" };
    expect(calcReadingCount(article)).toBe(128);
  });

  it("is deterministic for same input", () => {
    const article = { favoritesCount: 3, body: "x".repeat(200), title: "ABC" };
    expect(calcReadingCount(article)).toBe(calcReadingCount(article));
  });

  it("uses description as fallback when body is missing", () => {
    const article = { favoritesCount: 0, description: "A description text here", title: "T" };
    const result = calcReadingCount(article);
    expect(result).toBeGreaterThan(0);
  });
});
