import calculateReadingStats from "./readingStats";

it("should count pure Chinese text", () => {
  // "你好世界测试文章内容" has 10 Chinese characters
  const result = calculateReadingStats("你好世界测试文章内容");
  expect(result).toEqual({ wordCount: 10, readingTime: 1 });
});

it("should count pure English words", () => {
  const result = calculateReadingStats("hello world test article");
  expect(result).toEqual({ wordCount: 4, readingTime: 1 });
});

it("should count mixed Chinese and English text", () => {
  // 4 Chinese chars (你好世界) + 3 English words (hello, world, test) = 7
  const result = calculateReadingStats("你好 hello 世界 world test");
  expect(result).toEqual({ wordCount: 7, readingTime: 1 });
});

it("should strip markdown syntax before counting", () => {
  const markdown = [
    "# Heading",
    "",
    "**bold text** and *italic*",
    "[link text](https://example.com)",
    "![image alt](img.png)",
    "```code block```",
    "> blockquote text",
    "---",
    "- list item one",
    "2. numbered item",
  ].join("\n");
  // After stripping: "Heading", "bold", "text", "and", "italic",
  // "link", "text", "blockquote", "text", "list", "item", "one", "numbered", "item"
  // = 14 English words, 0 Chinese
  const result = calculateReadingStats(markdown);
  expect(result).toEqual({ wordCount: 14, readingTime: 1 });
});

it("should return zeros for empty string", () => {
  const result = calculateReadingStats("");
  expect(result).toEqual({ wordCount: 0, readingTime: 0 });
});

it("should return zeros for null input", () => {
  const result = calculateReadingStats(null);
  expect(result).toEqual({ wordCount: 0, readingTime: 0 });
});

it("should return zeros for undefined input", () => {
  const result = calculateReadingStats(undefined);
  expect(result).toEqual({ wordCount: 0, readingTime: 0 });
});

it("should calculate reading time with Math.ceil for 800 words", () => {
  const text = Array(800).fill("word").join(" ");
  const result = calculateReadingStats(text);
  expect(result).toEqual({ wordCount: 800, readingTime: 2 });
});

it("should calculate reading time for 1600 words", () => {
  const text = Array(1600).fill("word").join(" ");
  const result = calculateReadingStats(text);
  expect(result).toEqual({ wordCount: 1600, readingTime: 4 });
});
