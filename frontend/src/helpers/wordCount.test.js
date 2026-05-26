import { stripMarkdown, countWords, readingTimeMinutes } from "./wordCount";

describe("stripMarkdown", () => {
  it("should strip headers", () => {
    expect(stripMarkdown("# Hello")).toBe("Hello");
    expect(stripMarkdown("## World")).toBe("World");
    expect(stripMarkdown("###### Deep")).toBe("Deep");
  });

  it("should strip bold and italic markers", () => {
    expect(stripMarkdown("**bold**")).toBe("bold");
    expect(stripMarkdown("*italic*")).toBe("italic");
    expect(stripMarkdown("***bold italic***")).toBe("bold italic");
    expect(stripMarkdown("__bold__")).toBe("bold");
    expect(stripMarkdown("_italic_")).toBe("italic");
  });

  it("should strip links and keep link text", () => {
    expect(stripMarkdown("[link text](http://example.com)")).toBe("link text");
  });

  it("should strip images and keep alt text", () => {
    expect(stripMarkdown("![alt text](http://example.com/img.png)")).toBe(
      "alt text"
    );
  });

  it("should strip fenced code blocks", () => {
    expect(stripMarkdown("```js\ncode\n```")).toBe("");
  });

  it("should strip inline code delimiters and keep content", () => {
    expect(stripMarkdown("use `npm install`")).toBe("use npm install");
  });

  it("should strip blockquote markers", () => {
    expect(stripMarkdown("> quote")).toBe("quote");
  });

  it("should strip horizontal rules", () => {
    expect(stripMarkdown("---")).toBe("");
    expect(stripMarkdown("***")).toBe("");
    expect(stripMarkdown("___")).toBe("");
  });

  it("should strip unordered list markers", () => {
    expect(stripMarkdown("- item")).toBe("item");
    expect(stripMarkdown("* item")).toBe("item");
  });

  it("should strip ordered list markers", () => {
    expect(stripMarkdown("1. first")).toBe("first");
    expect(stripMarkdown("10. tenth")).toBe("tenth");
  });

  it("should handle empty and null input", () => {
    expect(stripMarkdown("")).toBe("");
    expect(stripMarkdown(null)).toBe("");
    expect(stripMarkdown(undefined)).toBe("");
  });

  it("should strip combined markdown in a multi-line document", () => {
    const input =
      "## Title\n\nSome **bold** and *italic* text.\n\n- list item\n\n> a quote";
    const result = stripMarkdown(input);
    expect(result).not.toMatch(/#/);
    expect(result).not.toMatch(/\*\*/);
    expect(result).toContain("bold");
    expect(result).toContain("italic");
    expect(result).toContain("list item");
    expect(result).toContain("a quote");
  });
});

describe("countWords", () => {
  it("should count simple whitespace-separated words", () => {
    expect(countWords("hello world")).toBe(2);
  });

  it("should handle multiple spaces between words", () => {
    expect(countWords("hello   world")).toBe(2);
  });

  it("should ignore leading and trailing whitespace", () => {
    expect(countWords("  hello world  ")).toBe(2);
  });

  it("should count each CJK character as one word", () => {
    expect(countWords("你好世界")).toBe(4);
  });

  it("should count mixed CJK and English words", () => {
    // "hello" (1) + "你" (1) + "好" (1) + "world" (1) = 4
    expect(countWords("hello 你好 world")).toBe(4);
  });

  it("should return 0 for empty input", () => {
    expect(countWords("")).toBe(0);
  });

  it("should return 0 for null or undefined input", () => {
    expect(countWords(null)).toBe(0);
    expect(countWords(undefined)).toBe(0);
  });

  it("should return 0 for whitespace-only input", () => {
    expect(countWords("   ")).toBe(0);
  });
});

describe("readingTimeMinutes", () => {
  it("should return 1 for small word counts", () => {
    expect(readingTimeMinutes(50)).toBe(1);
    expect(readingTimeMinutes(199)).toBe(1);
  });

  it("should return 1 for exactly 200 words", () => {
    expect(readingTimeMinutes(200)).toBe(1);
  });

  it("should return 2 for 201-400 words", () => {
    expect(readingTimeMinutes(201)).toBe(2);
    expect(readingTimeMinutes(400)).toBe(2);
  });

  it("should round up to the next minute", () => {
    expect(readingTimeMinutes(401)).toBe(3);
  });

  it("should return 1 for 0 or negative input", () => {
    expect(readingTimeMinutes(0)).toBe(1);
    expect(readingTimeMinutes(-10)).toBe(1);
  });

  it("should return 1 for null or undefined input", () => {
    expect(readingTimeMinutes(null)).toBe(1);
    expect(readingTimeMinutes(undefined)).toBe(1);
  });
});
