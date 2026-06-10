import { describe, it, expect } from 'vitest';
import { fakeViewCount, countWords, calcReadingTime } from './readingStats';

describe('fakeViewCount', () => {
  it('returns stable result for same slug', () => {
    expect(fakeViewCount('test-slug')).toBe(fakeViewCount('test-slug'));
  });
  it('returns value in range [50, 9950]', () => {
    const slugs = ['a', 'hello-world', 'my-article-123', 'x'];
    slugs.forEach(slug => {
      const v = fakeViewCount(slug);
      expect(v).toBeGreaterThanOrEqual(50);
      expect(v).toBeLessThanOrEqual(9950);
    });
  });
  it('returns 0 for empty slug', () => {
    expect(fakeViewCount('')).toBe(0);
    expect(fakeViewCount(null)).toBe(0);
    expect(fakeViewCount(undefined)).toBe(0);
  });
});

describe('countWords', () => {
  it('counts English words by spaces', () => {
    expect(countWords('hello world')).toBe(2);
  });
  it('counts Chinese characters individually', () => {
    expect(countWords('你好世界')).toBe(4);
  });
  it('handles mixed Chinese and English', () => {
    expect(countWords('hello 你好 world')).toBe(4);
  });
  it('returns 0 for empty string', () => {
    expect(countWords('')).toBe(0);
    expect(countWords(null)).toBe(0);
  });
});

describe('calcReadingTime', () => {
  it('returns 1 for 0 words', () => {
    expect(calcReadingTime(0)).toBe(1);
  });
  it('returns 1 for 300 words', () => {
    expect(calcReadingTime(300)).toBe(1);
  });
  it('returns 2 for 301 words', () => {
    expect(calcReadingTime(301)).toBe(2);
  });
  it('supports custom wpm', () => {
    expect(calcReadingTime(600, 600)).toBe(1);
  });
});
