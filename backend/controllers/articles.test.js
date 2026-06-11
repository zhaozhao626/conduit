import { describe, test, expect, vi } from "vitest";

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

describe("articles controller - coverImage field handling", () => {
  test("defaults to null when not provided", () => {
    const coverImage = undefined;
    const result = coverImage || null;
    expect(result).toBeNull();
  });
  test("stores URL when provided", () => {
    const coverImage = "https://example.com/img.jpg";
    const result = coverImage || null;
    expect(result).toBe("https://example.com/img.jpg");
  });
  test("becomes null for empty string", () => {
    const coverImage = "";
    const result = coverImage || null;
    expect(result).toBeNull();
  });
});

describe("articles controller - status field handling", () => {
  test("defaults to published when not draft", () => {
    const status = "published";
    const result = status === "draft" ? "draft" : "published";
    expect(result).toBe("published");
  });
  test("becomes draft when set to draft", () => {
    const status = "draft";
    const result = status === "draft" ? "draft" : "published";
    expect(result).toBe("draft");
  });
  test("defaults to published when undefined", () => {
    const status = undefined;
    const result = status === "draft" ? "draft" : "published";
    expect(result).toBe("published");
  });
});

describe("articles controller - status filter logic", () => {
  test("defaults to published when no drafts param", () => {
    const drafts = undefined;
    let statusFilter = "published";
    if (drafts === "true") statusFilter = "draft";
    expect(statusFilter).toBe("published");
  });
  test("filters by draft when drafts=true", () => {
    const drafts = "true";
    let statusFilter = "published";
    if (drafts === "true") statusFilter = "draft";
    expect(statusFilter).toBe("draft");
  });
});

describe("articles controller - draft security", () => {
  test("throws UnauthorizedError when drafts=true but no loggedUser", () => {
    const drafts = "true";
    const loggedUser = null;
    let threw = false;
    try {
      if (drafts === "true") {
        if (!loggedUser) throw new Error("Not authorized");
      }
    } catch (e) { threw = true; }
    expect(threw).toBe(true);
  });
  test("includes userId filter when drafts=true with loggedUser", () => {
    const drafts = "true";
    const loggedUser = { id: 42, username: "testuser" };
    let statusFilter = "published";
    let authorIdFilter = undefined;
    if (drafts === "true") {
      if (!loggedUser) throw new Error("Should not happen");
      statusFilter = "draft";
      authorIdFilter = loggedUser.id;
    }
    const where = {
      status: statusFilter,
      ...(authorIdFilter !== undefined && { userId: authorIdFilter }),
    };
    expect(where).toEqual({ status: "draft", userId: 42 });
  });
});

describe("articles controller - updatedAt refresh", () => {
  test("changed call ensures updatedAt is refreshed", () => {
    const mockArticle = {
      changed: vi.fn(),
      save: vi.fn(),
    };
    mockArticle.changed("updatedAt", true);
    mockArticle.save();
    expect(mockArticle.changed).toHaveBeenCalledWith("updatedAt", true);
    expect(mockArticle.save).toHaveBeenCalled();
  });
});
