import { getReadingCount } from "./readingCount";

describe("getReadingCount", () => {
  it("should return a number for a valid slug", () => {
    const count = getReadingCount("my-article-slug");
    expect(typeof count).toBe("number");
  });

  it("should return a count between 100 and 99999", () => {
    const count = getReadingCount("my-article-slug");
    expect(count).toBeGreaterThanOrEqual(100);
    expect(count).toBeLessThanOrEqual(99999);
  });

  it("should return the same count for the same slug (deterministic)", () => {
    const count1 = getReadingCount("same-slug");
    const count2 = getReadingCount("same-slug");
    expect(count1).toBe(count2);
  });

  it("should (very likely) return different counts for different slugs", () => {
    const count1 = getReadingCount("slug-one");
    const count2 = getReadingCount("slug-two");
    expect(count1).not.toBe(count2);
  });

  it("should return 100 for empty string input", () => {
    expect(getReadingCount("")).toBe(100);
  });

  it("should return 100 for null input", () => {
    expect(getReadingCount(null)).toBe(100);
  });

  it("should return 100 for undefined input", () => {
    expect(getReadingCount(undefined)).toBe(100);
  });

  it("should always return values in range for many slugs", () => {
    const slugs = [
      "a",
      "b",
      "c",
      "hello-world",
      "another-article",
      "react-tutorial",
      "vitest-guide",
      "conduit-app",
      "z",
      "aaaaaaaaaaaaaaaaaaaa",
    ];
    for (const slug of slugs) {
      const count = getReadingCount(slug);
      expect(count).toBeGreaterThanOrEqual(100);
      expect(count).toBeLessThanOrEqual(99999);
    }
  });
});
