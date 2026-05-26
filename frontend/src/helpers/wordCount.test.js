import { describe, it, expect } from "vitest";
import calcWordCount from "./wordCount";

describe("calcWordCount", () => {
  it("counts Chinese characters", () => {
    const result = calcWordCount("你好世界测试");
    expect(result.chars).toBe(6);
  });

  it("counts English words", () => {
    const result = calcWordCount("hello world test");
    expect(result.chars).toBe(3);
  });

  it("counts mixed Chinese and English", () => {
    const result = calcWordCount("你好 world 测试");
    expect(result.chars).toBe(3); // 2 chinese chars + 1 english word
  });

  it("calculates reading time at 300 chars/min minimum 1", () => {
    const result = calcWordCount("你好");
    expect(result.minutes).toBe(1);
  });

  it("calculates reading time for longer text", () => {
    const longText = "你".repeat(600);
    const result = calcWordCount(longText);
    expect(result.chars).toBe(600);
    expect(result.minutes).toBe(2);
  });

  it("returns zero for empty/null input", () => {
    expect(calcWordCount(null)).toEqual({ chars: 0, minutes: 0 });
    expect(calcWordCount("")).toEqual({ chars: 0, minutes: 0 });
  });

  it("strips markdown syntax before counting", () => {
    const md = "# 标题\n\n**加粗** 和 [链接](http://example.com)";
    const result = calcWordCount(md);
    expect(result.chars).toBeGreaterThan(0);
  });
});
