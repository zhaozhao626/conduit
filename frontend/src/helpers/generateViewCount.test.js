import generateViewCount from "./generateViewCount";

it("should return the same number for the same slug", () => {
  const slug = "test-article-slug";
  const first = generateViewCount(slug);
  const second = generateViewCount(slug);
  expect(first).toBe(second);
});

it("should return different numbers for different slugs", () => {
  const slug1 = "article-one";
  const slug2 = "article-two";
  const count1 = generateViewCount(slug1);
  const count2 = generateViewCount(slug2);
  expect(count1).not.toBe(count2);
});

it("should return a positive integer", () => {
  const count = generateViewCount("some-slug");
  expect(count).toBeGreaterThan(0);
  expect(Number.isInteger(count)).toBe(true);
});

it("should return a number between 10 and 9999", () => {
  const count = generateViewCount("some-slug");
  expect(count).toBeGreaterThanOrEqual(10);
  expect(count).toBeLessThanOrEqual(9999);
});

it("should handle empty string", () => {
  const count = generateViewCount("");
  expect(count).toBe(0);
});

it("should handle undefined", () => {
  const count = generateViewCount(undefined);
  expect(count).toBe(0);
});

it("should handle null", () => {
  const count = generateViewCount(null);
  expect(count).toBe(0);
});

it("should generate reasonable distribution", () => {
  const counts = new Set();
  for (let i = 0; i < 100; i++) {
    counts.add(generateViewCount(`article-${i}`));
  }
  // Should have at least 50 different values out of 100
  expect(counts.size).toBeGreaterThanOrEqual(50);
});