import readingCountFromSlug from "./readingCountFromSlug";

it("should return the same value for the same slug", () => {
  const slug = "test-article-slug";
  expect(readingCountFromSlug(slug)).toBe(readingCountFromSlug(slug));
});

it("should return a value in [100, 999] range", () => {
  const slugs = ["a", "hello-world", "react-tutorial-2024", "x", "very-long-slug-with-many-characters"];
  slugs.forEach((slug) => {
    const count = readingCountFromSlug(slug);
    expect(count).toBeGreaterThanOrEqual(100);
    expect(count).toBeLessThanOrEqual(999);
  });
});

it("should return different values for different slugs", () => {
  const count1 = readingCountFromSlug("article-one");
  const count2 = readingCountFromSlug("article-two");
  expect(count1).not.toBe(count2);
});

it("should return 0 for empty string", () => {
  expect(readingCountFromSlug("")).toBe(0);
});

it("should return 0 for null/undefined", () => {
  expect(readingCountFromSlug(null)).toBe(0);
  expect(readingCountFromSlug(undefined)).toBe(0);
});
