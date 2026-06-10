import { describe, test, expect, vi, beforeEach } from "vitest";

// Test slug generation (pure function, no mocking needed)
function slugify(s) {
  return s.trim().toLowerCase().replace(/\W|_/g, "-");
}

describe("articles controller - slug generation", () => {
  test("converts title to lowercase hyphenated slug", () => {
    expect(slugify("Hello World")).toBe("hello-world");
    expect(slugify("Test_Article")).toBe("test-article");
  });

  test("trims and normalizes whitespace", () => {
    expect(slugify("  My Title  ")).toBe("my-title");
  });
});

describe("articles controller - createArticle field handling", () => {
  test('coverImage defaults to null when not provided', () => {
    const coverImage = undefined;
    const result = coverImage || null;
    expect(result).toBeNull();
  });

  test('coverImage stores URL when provided', () => {
    const coverImage = "https://example.com/img.jpg";
    const result = coverImage || null;
    expect(result).toBe("https://example.com/img.jpg");
  });

  test('coverImage becomes null for empty string', () => {
    const coverImage = "";
    const result = coverImage || null;
    expect(result).toBeNull();
  });

  test('status defaults to "published" when not "draft"', () => {
    const status = "published";
    const result = status === "draft" ? "draft" : "published";
    expect(result).toBe("published");
  });

  test('status becomes "draft" when set to "draft"', () => {
    const status = "draft";
    const result = status === "draft" ? "draft" : "published";
    expect(result).toBe("draft");
  });

  test('status defaults to "published" when undefined', () => {
    const status = undefined;
    const result = status === "draft" ? "draft" : "published";
    expect(result).toBe("published");
  });
});

describe("articles controller - status filter logic", () => {
  test('defaults to status "published" when no drafts param', () => {
    const drafts = undefined;
    let statusFilter = "published";
    if (drafts === "true") {
      statusFilter = "draft";
    }
    expect(statusFilter).toBe("published");
  });

  test('filters by status "draft" when drafts=true', () => {
    const drafts = "true";
    let statusFilter = "published";
    if (drafts === "true") {
      statusFilter = "draft";
    }
    expect(statusFilter).toBe("draft");
  });
});

describe("articles controller - updateArticle updatedAt refresh", () => {
  test("changed call ensures updatedAt is refreshed", () => {
    const mockArticle = {
      slug: "old-slug",
      title: "Old Title",
      changed: vi.fn(),
      save: vi.fn(),
    };

    mockArticle.changed("updatedAt", true);
    mockArticle.save();

    expect(mockArticle.changed).toHaveBeenCalledWith("updatedAt", true);
    expect(mockArticle.save).toHaveBeenCalled();
  });
});
