import { describe, test, expect } from "vitest";
import wordCount from "./wordCount";

describe("wordCount", () => {
  test("returns zeros for null", () => {
    expect(wordCount(null)).toEqual({ charCount: 0, readMinutes: 0 });
  });
  test("returns zeros for undefined", () => {
    expect(wordCount(undefined)).toEqual({ charCount: 0, readMinutes: 0 });
  });
  test("returns zeros for empty string", () => {
    expect(wordCount("")).toEqual({ charCount: 0, readMinutes: 0 });
  });
  test("counts Chinese characters", () => {
    const result = wordCount("这是一个测试文章");
    expect(result.charCount).toBe(8);
    expect(result.readMinutes).toBeGreaterThanOrEqual(1);
  });
  test("counts English words", () => {
    const result = wordCount("Hello world this is a test");
    expect(result.charCount).toBe(6);
    expect(result.readMinutes).toBeGreaterThanOrEqual(1);
  });
  test("counts mixed Chinese and English", () => {
    const result = wordCount("这是 Hello 世界的 test");
    expect(result.charCount).toBe(7); // 5 Chinese (这,是,世,界,的) + 2 English words
  });
  test("strips markdown syntax", () => {
    const result = wordCount("# Header\n**bold** _italic_ [link](url)");
    expect(result.charCount).toBeGreaterThan(0);
  });
});
