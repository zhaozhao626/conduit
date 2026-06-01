import readingStats from "./readingStats";

describe("readingStats", () => {
  it("counts Chinese characters correctly", () => {
    // "你好世界测试文章内容" = 10 CJK chars → wordCount=10, readingTime=1
    const { wordCount, readingTime } = readingStats("你好世界测试文章内容");
    expect(wordCount).toBe(10);
    expect(readingTime).toBe(1);
  });

  it("counts English words correctly", () => {
    const { wordCount } = readingStats("hello world test article");
    expect(wordCount).toBe(4);
  });

  it("counts mixed Chinese and English text", () => {
    // "你好 hello 世界 world test case" = 4 CJK + 4 English = 8
    const { wordCount } = readingStats("你好 hello 世界 world test case");
    expect(wordCount).toBe(8);
  });

  it("strips markdown syntax before counting", () => {
    const md = "# Title\n\n**Bold text** and [link](https://example.com)\n\n```code block```\n\n![image](img.png)";
    // After stripping: "Title\n\nBold text and link\n\n\n\n" → "Title" + "Bold" + "text" + "and" + "link" = 5 English words
    const { wordCount } = readingStats(md);
    expect(wordCount).toBe(5);
  });

  it("returns wordCount 0 for empty string", () => {
    const { wordCount, readingTime } = readingStats("");
    expect(wordCount).toBe(0);
    expect(readingTime).toBe(1);
  });

  it("returns wordCount 0 for null/undefined", () => {
    expect(readingStats(null).wordCount).toBe(0);
    expect(readingStats(undefined).wordCount).toBe(0);
  });

  it("calculates reading time with ceiling (401 words → 2 min)", () => {
    // Generate text with exactly 401 Chinese characters
    const text = "好".repeat(401);
    const { wordCount, readingTime } = readingStats(text);
    expect(wordCount).toBe(401);
    expect(readingTime).toBe(2);
  });
});
