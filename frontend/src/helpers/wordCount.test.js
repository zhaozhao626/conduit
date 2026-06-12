import { describe, expect, it } from "vitest";
import wordCount from "./wordCount";

describe("wordCount", () => {
  it("returns zero counts for empty body", () => {
    expect(wordCount("")).toEqual({ charCount: 0, readMinutes: 0 });
  });

  it("returns zero counts for null/undefined body", () => {
    expect(wordCount(null)).toEqual({ charCount: 0, readMinutes: 0 });
    expect(wordCount(undefined)).toEqual({ charCount: 0, readMinutes: 0 });
  });

  it("calculates character count correctly", () => {
    const result = wordCount("Hello World");
    expect(result.charCount).toBe(11);
  });

  it("calculates reading time for English text", () => {
    // ~200 words/min, 5 chars/word => ~1000 chars/min
    const text = "a".repeat(1000);
    const result = wordCount(text);
    expect(result.readMinutes).toBeGreaterThanOrEqual(1);
  });

  it("calculates reading time for Chinese text", () => {
    // ~400 chars/min for Chinese
    const text = "你".repeat(400);
    const result = wordCount(text);
    expect(result.readMinutes).toBeGreaterThanOrEqual(1);
  });

  it("handles mixed Chinese and English text", () => {
    const text = "这是一个测试 Hello World 这是另一个测试";
    const result = wordCount(text);
    expect(result.charCount).toBeGreaterThan(0);
    expect(result.readMinutes).toBeGreaterThanOrEqual(1);
  });

  it("minimum reading time is 1 minute", () => {
    const result = wordCount("Hi");
    expect(result.readMinutes).toBeGreaterThanOrEqual(1);
  });
});
