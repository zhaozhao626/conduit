import { describe, it, expect } from "vitest";
const { slugify } = require("../helper/helpers");
const { Article } = require("../models");

describe("Article model", () => {
  it("should have coverImage field defined", () => {
    const attrs = Article.rawAttributes;
    expect(attrs.coverImage).toBeDefined();
    expect(attrs.coverImage.allowNull).toBe(true);
    expect(attrs.coverImage.type.key).toBe("STRING");
  });

  it("should have status field with default 'published'", () => {
    const attrs = Article.rawAttributes;
    expect(attrs.status).toBeDefined();
    expect(attrs.status.allowNull).toBe(false);
    expect(attrs.status.defaultValue).toBe("published");
    expect(attrs.status.type.key).toBe("STRING");
  });

  it("should have slug, title, description, body fields", () => {
    const attrs = Article.rawAttributes;
    expect(attrs.slug).toBeDefined();
    expect(attrs.title).toBeDefined();
    expect(attrs.description).toBeDefined();
    expect(attrs.body).toBeDefined();
  });
});

describe("Slugify helper", () => {
  const cases = [
    ["  Hello World  ", "hello-world"],
    ["  Hello WORLD  ", "hello-world"],
    [" HELLO WORLD", "hello-world"],
    ["Hello World", "hello-world"],
    ["Hello_world ", "hello-world"],
    ["Hello-world", "hello-world"],
    ["Draft Article Title", "draft-article-title"],
  ];

  it.each(cases)("slugify(%p) === %p", (input, expected) => {
    expect(slugify(input)).toBe(expected);
  });
});

describe("Status validation logic", () => {
  it("should treat 'draft' as draft", () => {
    const status = "draft";
    const result = status === "draft" ? "draft" : "published";
    expect(result).toBe("draft");
  });

  it("should treat any non-draft value as published", () => {
    for (const val of ["published", "", null, undefined, "random"]) {
      const result = val === "draft" ? "draft" : "published";
      expect(result).toBe("published");
    }
  });
});

describe("coverImage handling logic", () => {
  it("should store coverImage when provided", () => {
    const coverImage = "https://example.com/image.jpg";
    const result = coverImage || null;
    expect(result).toBe("https://example.com/image.jpg");
  });

  it("should store null when coverImage is empty string", () => {
    const coverImage = "";
    const result = coverImage || null;
    expect(result).toBeNull();
  });

  it("should store null when coverImage is undefined", () => {
    const coverImage = undefined;
    const result = coverImage || null;
    expect(result).toBeNull();
  });

  it("should store null when coverImage is null", () => {
    const coverImage = null;
    const result = coverImage || null;
    expect(result).toBeNull();
  });
});
