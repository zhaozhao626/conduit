import { describe, it, expect } from 'vitest';
import { generateFakeViewCount, countWords, calcReadingTime } from './readingStats';

describe('generateFakeViewCount', () => {
  it('returns stable result for same slug', () => {
    const a = generateFakeViewCount('test-article');
    const b = generateFakeViewCount('test-article');
    expect(a).toBe(b);
  });
  it('returns value in range [50, 9950]', () => {
    const slugs = ['a', 'hello-world', 'very-long-slug-name', '中文slug'];
    for (const slug of slugs) {
      const result = generateFakeViewCount(slug);
      expect(result).toBeGreaterThanOrEqual(50);
      expect(result).toBeLessThanOrEqual(9950);
    }
  });
  it('returns 0 for empty/null slug', () => {
    expect(generateFakeViewCount('')).toBe(0);
    expect(generateFakeViewCount(null)).toBe(0);
    expect(generateFakeViewCount(undefined)).toBe(0);
  });
});

describe('countWords', () => {
  it('counts English words by space', () => {
    expect(countWords('hello world')).toBe(2);
  });
  it('counts Chinese characters individually', () => {
    expect(countWords('你好世界')).toBe(4);
  });
  it('counts mixed Chinese and English', () => {
    // 'hello 你好 world' → segments: ['hello', '你好', 'world']
    // 'hello' → 1 English word; '你好' → 2 Chinese chars; 'world' → 1 English word = 4
    expect(countWords('hello 你好 world')).toBe(4);
  });
  it('returns 0 for empty/null/undefined', () => {
    expect(countWords('')).toBe(0);
    expect(countWords(null)).toBe(0);
    expect(countWords(undefined)).toBe(0);
  });
  it('handles whitespace-only string', () => {
    expect(countWords('   ')).toBe(0);
  });
});

describe('calcReadingTime', () => {
  it('returns 1 for 0 or negative words', () => {
    expect(calcReadingTime(0)).toBe(1);
    expect(calcReadingTime(-5)).toBe(1);
  });
  it('returns 1 for small word count', () => {
    expect(calcReadingTime(100)).toBe(1);
    expect(calcReadingTime(300)).toBe(1);
  });
  it('returns correct ceiling for larger counts', () => {
    expect(calcReadingTime(301)).toBe(2);
    expect(calcReadingTime(600)).toBe(2);
    expect(calcReadingTime(900)).toBe(3);
  });
  it('supports custom wpm', () => {
    expect(calcReadingTime(600, 200)).toBe(3);
  });
});
