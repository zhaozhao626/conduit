import { describe, test, expect } from "vitest";
import relativeTimeFormatter from "./relativeTimeFormatter";

describe("relativeTimeFormatter", () => {
  const NOW = new Date("2026-01-01T12:00:00Z");

  test("returns null for null input", () => {
    expect(relativeTimeFormatter(null, NOW)).toBeNull();
  });

  test("returns null for undefined input", () => {
    expect(relativeTimeFormatter(undefined, NOW)).toBeNull();
  });

  test("returns null for invalid date string", () => {
    expect(relativeTimeFormatter("not-a-date", NOW)).toBeNull();
  });

  test('returns "刚刚" for dates less than 60 seconds ago', () => {
    const recent = new Date("2026-01-01T12:00:30Z").toISOString();
    expect(relativeTimeFormatter(recent, NOW)).toBe("刚刚");
  });

  test('returns "刚刚" for 0-second difference', () => {
    const same = new Date("2026-01-01T12:00:00Z").toISOString();
    expect(relativeTimeFormatter(same, NOW)).toBe("刚刚");
  });

  test("returns singular minute in Chinese", () => {
    const oneMinAgo = new Date("2026-01-01T11:59:00Z").toISOString();
    expect(relativeTimeFormatter(oneMinAgo, NOW)).toBe("1 分钟前");
  });

  test("returns plural minutes in Chinese", () => {
    const fiveMinAgo = new Date("2026-01-01T11:55:00Z").toISOString();
    expect(relativeTimeFormatter(fiveMinAgo, NOW)).toBe("5 分钟前");
  });

  test("returns hours in Chinese", () => {
    const threeHoursAgo = new Date("2026-01-01T09:00:00Z").toISOString();
    expect(relativeTimeFormatter(threeHoursAgo, NOW)).toBe("3 小时前");
  });

  test("returns days in Chinese", () => {
    const threeDaysAgo = new Date("2025-12-29T12:00:00Z").toISOString();
    expect(relativeTimeFormatter(threeDaysAgo, NOW)).toBe("3 天前");
  });

  test("returns weeks in Chinese", () => {
    const twoWeeksAgo = new Date("2025-12-18T12:00:00Z").toISOString();
    expect(relativeTimeFormatter(twoWeeksAgo, NOW)).toBe("2 周前");
  });

  test("returns months in Chinese", () => {
    const threeMonthsAgo = new Date("2025-10-03T12:00:00Z").toISOString();
    expect(relativeTimeFormatter(threeMonthsAgo, NOW)).toBe("3 个月前");
  });

  test("returns YYYY-MM-DD fallback for dates over a year ago", () => {
    const twoYearsAgo = new Date("2024-01-01T12:00:00Z").toISOString();
    expect(relativeTimeFormatter(twoYearsAgo, NOW)).toBe("2024-01-01");
  });

  test("uses Date.now() when now parameter is not provided", () => {
    // Passing the same ISO time should yield 刚刚 when called at that instant,
    // but here we just verify it doesn't throw and returns a string.
    const result = relativeTimeFormatter(new Date().toISOString());
    expect(typeof result).toBe("string");
  });

  test("handles future dates gracefully", () => {
    const future = new Date("2026-01-01T12:00:01Z").toISOString();
    expect(relativeTimeFormatter(future, NOW)).toBe("刚刚");
  });
});
