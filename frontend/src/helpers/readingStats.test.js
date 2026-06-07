import calculateReadingStats from "./readingStats";

describe("calculateReadingStats", () => {
  it("should count Chinese characters correctly", () => {
    const result = calculateReadingStats("你好世界测试文章内容");
    expect(result.wordCount).toBe(10);
    expect(result.readingTime).toBe(1);
  });

  it("should count English words correctly", () => {
    const result = calculateReadingStats("hello world test article");
    expect(result.wordCount).toBe(4);
    expect(result.readingTime).toBe(1);
  });

  it("should count mixed Chinese and English text", () => {
    const result = calculateReadingStats("你好 hello 世界 world test");
    // 4 Chinese chars + 3 English words = 7
    expect(result.wordCount).toBe(7);
    expect(result.readingTime).toBe(1);
  });

  it("should strip markdown syntax before counting", () => {
    const markdown = "# Title\n\n**Bold text** and *italic*.\n\n[link](https://example.com)\n\n```code block```\n\n- list item\n\n> quote";
    const result = calculateReadingStats(markdown);
    // After stripping: "Title\n\nBold text and italic.\n\nlink\n\n\n\nlist item\n\nquote"
    // Words: Title, Bold, text, and, italic, link, list, item, quote = 9
    expect(result.wordCount).toBe(9);
    expect(result.readingTime).toBe(1);
  });

  it("should return 0 for empty string", () => {
    const result = calculateReadingStats("");
    expect(result.wordCount).toBe(0);
    expect(result.readingTime).toBe(0);
  });

  it("should return 0 for null or undefined", () => {
    expect(calculateReadingStats(null).wordCount).toBe(0);
    expect(calculateReadingStats(undefined).wordCount).toBe(0);
    expect(calculateReadingStats(null).readingTime).toBe(0);
  });

  it("should calculate reading time for long text", () => {
    // 800 Chinese chars => 800/400 = 2 minutes
    const longText = "字".repeat(800);
    const result = calculateReadingStats(longText);
    expect(result.wordCount).toBe(800);
    expect(result.readingTime).toBe(2);
  });

  it("should handle text with images and links", () => {
    const text = "![image alt](img.png) some text here [click](url.com) more words";
    const result = calculateReadingStats(text);
    // "some text here click more words" = 6 words
    expect(result.wordCount).toBe(6);
  });

  it("should ensure minimum reading time of 1 minute", () => {
    const result = calculateReadingStats("短");
    expect(result.wordCount).toBe(1);
    expect(result.readingTime).toBe(1);
  });
});
