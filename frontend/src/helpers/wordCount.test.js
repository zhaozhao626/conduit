import { describe, test, expect } from "vitest";
import wordCount from "./wordCount";

describe("wordCount", () => {
  test("returns zero for null/undefined/empty input", () => {
    expect(wordCount(null)).toEqual({ charCount: 0, readMinutes: 0 });
    expect(wordCount(undefined)).toEqual({ charCount: 0, readMinutes: 0 });
    expect(wordCount("")).toEqual({ charCount: 0, readMinutes: 0 });
  });

  test("counts Chinese characters correctly", () => {
    const result = wordCount("你好世界");
    expect(result.charCount).toBe(4);
    expect(result.readMinutes).toBeGreaterThanOrEqual(1);
  });

  test("counts English words correctly", () => {
    const result = wordCount("Hello world this is a test");
    expect(result.charCount).toBe(6);
  });

  test("handles mixed Chinese and English text", () => {
    const result = wordCount("这是一个 Hello World 测试");
    // Chinese chars: 这是一个测试 = 6, English words: Hello World = 2
    expect(result.charCount).toBe(8);
    expect(result.readMinutes).toBeGreaterThanOrEqual(1);
  });

  test("strips markdown syntax before counting", () => {
    const result = wordCount("# Hello\n\n**bold** and *italic* with `code`");
    // After strip: Hello bold and italic with (inline code removed)
    expect(result.charCount).toBe(5);
  });

  test("strips image and link markdown", () => {
    const result = wordCount("Check [this link](http://example.com) and ![image](img.png)");
    // After strip: Check this link and
    expect(result.charCount).toBe(4);
  });

  test("handles code blocks", () => {
    const result = wordCount("Before\n```js\nconst x = 1;\n```\nAfter");
    // After strip: Before  After
    expect(result.charCount).toBe(2);
  });

  test("readMinutes is at least 1 for non-empty text", () => {
    const result = wordCount("Hi");
    expect(result.readMinutes).toBeGreaterThanOrEqual(1);
  });
});
