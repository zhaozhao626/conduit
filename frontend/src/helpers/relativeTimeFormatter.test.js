import { describe, test, expect } from "vitest";
import relativeTimeFormatter from "./relativeTimeFormatter";

describe("relativeTimeFormatter", () => {
  const now = new Date("2026-06-11T12:00:00Z");

  test("returns null for null input", () => {
    expect(relativeTimeFormatter(null)).toBeNull();
  });
  test("returns null for undefined input", () => {
    expect(relativeTimeFormatter(undefined)).toBeNull();
  });
  test("returns null for invalid date", () => {
    expect(relativeTimeFormatter("not-a-date")).toBeNull();
  });
  test('returns "刚刚" for less than 60 seconds', () => {
    const date = new Date("2026-06-11T11:59:30Z");
    expect(relativeTimeFormatter(date, now)).toBe("刚刚");
  });
  test("returns minutes ago", () => {
    const date = new Date("2026-06-11T11:55:00Z");
    expect(relativeTimeFormatter(date, now)).toBe("5 分钟前");
  });
  test("returns hours ago", () => {
    const date = new Date("2026-06-11T09:00:00Z");
    expect(relativeTimeFormatter(date, now)).toBe("3 小时前");
  });
  test("returns days ago", () => {
    const date = new Date("2026-06-09T12:00:00Z");
    expect(relativeTimeFormatter(date, now)).toBe("2 天前");
  });
  test("returns weeks ago", () => {
    const date = new Date("2026-05-28T12:00:00Z");
    expect(relativeTimeFormatter(date, now)).toBe("2 周前");
  });
  test("returns months ago", () => {
    const date = new Date("2026-04-11T12:00:00Z");
    expect(relativeTimeFormatter(date, now)).toBe("2 个月前");
  });
  test("returns YYYY-MM-DD for very old dates", () => {
    const date = new Date("2024-01-15T12:00:00Z");
    expect(relativeTimeFormatter(date, now)).toBe("2024-01-15");
  });
  test('returns "刚刚" for future dates', () => {
    const date = new Date("2026-06-11T13:00:00Z");
    expect(relativeTimeFormatter(date, now)).toBe("刚刚");
  });
  test("works without now parameter", () => {
    const recent = new Date(Date.now() - 5 * 60 * 1000);
    const result = relativeTimeFormatter(recent);
    expect(result).toMatch(/分钟前/);
  });
});
