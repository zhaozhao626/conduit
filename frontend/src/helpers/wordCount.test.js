import { describe, it, expect } from "vitest";
import wordCount from "./wordCount";

describe("wordCount", () => {
  it("returns {0, 0} for null", () => {
    expect(wordCount(null)).toEqual({ charCount: 0, readMinutes: 0 });
  });

  it("returns {0, 0} for undefined", () => {
    expect(wordCount(undefined)).toEqual({ charCount: 0, readMinutes: 0 });
  });

  it("returns {0, 0} for empty string", () => {
    expect(wordCount("")).toEqual({ charCount: 0, readMinutes: 0 });
  });

  it("counts pure Chinese text", () => {
    const result = wordCount("这是一个测试文章");
    expect(result.charCount).toBe(8);
    expect(result.readMinutes).toBeGreaterThanOrEqual(1);
  });

  it("counts pure English text", () => {
    const result = wordCount("This is a test article with several words");
    expect(result.charCount).toBe(8);
    expect(result.readMinutes).toBeGreaterThanOrEqual(1);
  });

  it("handles mixed Chinese and English", () => {
    const result = wordCount("Hello 世界，这是一个 test");
    // 中文：世界这是一个 = 6, 英文：Hello ， test = 3
    expect(result.charCount).toBe(9);
    expect(result.readMinutes).toBeGreaterThanOrEqual(1);
  });

  it("strips Markdown syntax", () => {
    const md = "# Title\n\nSome **bold** and *italic* text.\n\n- list item";
    const result = wordCount(md);
    // After stripping: "Title Some bold and italic text. list item"
    expect(result.charCount).toBeGreaterThan(0);
    // Should not count markdown characters as words
    expect(result.charCount).toBeLessThan(15);
  });

  it("minimum read time is 1 minute", () => {
    const result = wordCount("Hi");
    expect(result.readMinutes).toBe(1);
  });

  it("handles longer text with reasonable read time", () => {
    const longText = "word ".repeat(400); // 400 words
    const result = wordCount(longText);
    expect(result.charCount).toBe(400);
    expect(result.readMinutes).toBe(2); // 400/200 = 2
  });
});
