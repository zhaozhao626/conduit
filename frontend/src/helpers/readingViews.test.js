import readingViews from "./readingViews";

describe("readingViews", () => {
  it("returns a number for a valid slug", () => {
    const result = readingViews("my-article-slug");
    expect(typeof result).toBe("number");
    expect(result).toBeGreaterThanOrEqual(0);
    expect(result).toBeLessThan(10000);
  });

  it("returns the same number for the same slug (stability)", () => {
    const slug = "test-article-123";
    const first = readingViews(slug);
    const second = readingViews(slug);
    const third = readingViews(slug);
    expect(first).toBe(second);
    expect(second).toBe(third);
  });

  it("returns different numbers for different slugs", () => {
    const results = new Set();
    for (let i = 0; i < 20; i++) {
      results.add(readingViews(`article-${i}`));
    }
    // With 20 different slugs, we expect at least some variety
    expect(results.size).toBeGreaterThan(1);
  });

  it("returns 0 for empty string", () => {
    expect(readingViews("")).toBe(0);
  });

  it("returns 0 for null", () => {
    expect(readingViews(null)).toBe(0);
  });

  it("returns 0 for undefined", () => {
    expect(readingViews(undefined)).toBe(0);
  });

  it("returns 0 for non-string input", () => {
    expect(readingViews(12345)).toBe(0);
    expect(readingViews({})).toBe(0);
  });

  it("always returns a non-negative integer below 10000", () => {
    const slugs = [
      "hello-world",
      "a",
      "this-is-a-very-long-article-slug-with-many-words",
      "中文文章",
      "UPPER-CASE-SLUG",
    ];
    for (const slug of slugs) {
      const views = readingViews(slug);
      expect(views).toBeGreaterThanOrEqual(0);
      expect(views).toBeLessThan(10000);
      expect(Number.isInteger(views)).toBe(true);
    }
  });
});
