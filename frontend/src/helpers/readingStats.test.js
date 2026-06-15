import { describe, it, expect } from "vitest";
import calculateReadingStats from "./readingStats";

describe("calculateReadingStats", () => {
  it("counts Chinese characters correctly", () => {
    const { wordCount } = calculateReadingStats("你好世界测试文章内容");
    expect(wordCount).toBe(10);
  });

  it("counts English words correctly", () => {
    const { wordCount } = calculateReadingStats("hello world test article here");
    expect(wordCount).toBe(5);
  });

  it("counts mixed Chinese and English text", () => {
    const { wordCount } = calculateReadingStats("你好 hello 世界 world test");
    expect(wordCount).toBe(7); // 4 Chinese + 3 English
  });

  it("strips markdown syntax before counting", () => {
    const markdown =
      "# Title\n\n**bold** and *italic*\n\n[link](https://example.com)\n\n![image](pic.png)\n\n```\ncode block\n```";
    const { wordCount } = calculateReadingStats(markdown);
    expect(wordCount).toBe(5); // Title + bold + and + italic + link
  });

  it("returns 0 wordCount for empty string", () => {
    const { wordCount } = calculateReadingStats("");
    expect(wordCount).toBe(0);
  });

  it("returns 0 wordCount for null input", () => {
    const { wordCount } = calculateReadingStats(null);
    expect(wordCount).toBe(0);
  });

  it("returns 0 wordCount for undefined input", () => {
    const { wordCount } = calculateReadingStats(undefined);
    expect(wordCount).toBe(0);
  });

  it("calculates reading time as ceil(wordCount/400), minimum 1", () => {
    const longText = "字".repeat(800);
    const { readingTime } = calculateReadingStats(longText);
    expect(readingTime).toBe(2);
  });

  it("returns at least 1 minute reading time for non-empty text", () => {
    const { readingTime } = calculateReadingStats("短");
    expect(readingTime).toBe(1);
  });
});
