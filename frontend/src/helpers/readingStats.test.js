import { describe, it, expect } from "vitest";
import calculateReadingStats from "./readingStats";

describe("calculateReadingStats", () => {
  it("counts Chinese characters correctly", () => {
    const { wordCount } = calculateReadingStats("你好世界测试文章内容");
    expect(wordCount).toBe(10);
  });

  it("counts English words correctly", () => {
    const { wordCount } = calculateReadingStats("hello world test article");
    expect(wordCount).toBe(4);
  });

  it("counts mixed Chinese and English text", () => {
    const { wordCount } = calculateReadingStats("你好 hello 世界 world test");
    expect(wordCount).toBe(7); // 4 Chinese + 3 English
  });

  it("strips markdown syntax before counting", () => {
    const markdown =
      "# 标题\n\n**粗体** 文字和 *斜体* 文字\n\n[链接文本](https://example.com)\n\n![图片](img.png)\n\n```code block```\n\n- 列表项一\n- 列表项二";
    const { wordCount } = calculateReadingStats(markdown);
    // After stripping: "标题 粗体 文字和 斜体 文字 链接文本 列表项一 列表项二"
    // Chinese: 标题(2) + 粗体(2) + 文字和(3) + 斜体(2) + 文字(2) + 链接文本(4) + 列表项一(4) + 列表项二(4) = 23
    expect(wordCount).toBe(23);
  });

  it("returns 0 for empty string", () => {
    const { wordCount, readingTime } = calculateReadingStats("");
    expect(wordCount).toBe(0);
    expect(readingTime).toBe(0);
  });

  it("returns 0 for null input", () => {
    const { wordCount, readingTime } = calculateReadingStats(null);
    expect(wordCount).toBe(0);
    expect(readingTime).toBe(0);
  });

  it("returns 0 for undefined input", () => {
    const { wordCount, readingTime } = calculateReadingStats(undefined);
    expect(wordCount).toBe(0);
    expect(readingTime).toBe(0);
  });

  it("calculates reading time as ceil(wordCount/400), minimum 1", () => {
    const longText = "字".repeat(800);
    const { readingTime } = calculateReadingStats(longText);
    expect(readingTime).toBe(2);
  });

  it("guarantees minimum reading time of 1 minute for non-empty text", () => {
    const { readingTime } = calculateReadingStats("你好");
    expect(readingTime).toBe(1);
  });
});
