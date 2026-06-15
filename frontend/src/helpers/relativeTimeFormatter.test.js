import { describe, it, expect } from "vitest";
import relativeTimeFormatter from "./relativeTimeFormatter";

describe("relativeTimeFormatter", () => {
  it("returns null for null input", () => {
    expect(relativeTimeFormatter(null)).toBeNull();
  });
  it("returns null for undefined input", () => {
    expect(relativeTimeFormatter(undefined)).toBeNull();
  });
  it("returns null for invalid date", () => {
    expect(relativeTimeFormatter("not-a-date")).toBeNull();
  });
  it("returns 刚刚 for less than 60 seconds ago", () => {
    const now = new Date("2026-06-12T12:00:30Z");
    const date = "2026-06-12T12:00:00Z";
    expect(relativeTimeFormatter(date, now)).toBe("刚刚");
  });
  it("returns X 分钟前", () => {
    const now = new Date("2026-06-12T12:05:00Z");
    const date = "2026-06-12T12:00:00Z";
    expect(relativeTimeFormatter(date, now)).toBe("5 分钟前");
  });
  it("returns X 小时前", () => {
    const now = new Date("2026-06-12T15:00:00Z");
    const date = "2026-06-12T12:00:00Z";
    expect(relativeTimeFormatter(date, now)).toBe("3 小时前");
  });
  it("returns X 天前", () => {
    const now = new Date("2026-06-15T12:00:00Z");
    const date = "2026-06-12T12:00:00Z";
    expect(relativeTimeFormatter(date, now)).toBe("3 天前");
  });
  it("returns X 周前", () => {
    const now = new Date("2026-06-26T12:00:00Z");
    const date = "2026-06-12T12:00:00Z";
    expect(relativeTimeFormatter(date, now)).toBe("2 周前");
  });
  it("returns X 个月前", () => {
    const now = new Date("2026-08-12T12:00:00Z");
    const date = "2026-06-12T12:00:00Z";
    expect(relativeTimeFormatter(date, now)).toBe("2 个月前");
  });
  it("returns X 年前", () => {
    const now = new Date("2028-06-12T12:00:00Z");
    const date = "2026-06-12T12:00:00Z";
    expect(relativeTimeFormatter(date, now)).toBe("2 年前");
  });
  it("returns 刚刚 for future dates", () => {
    const now = new Date("2026-06-12T12:00:00Z");
    const date = "2026-06-12T15:00:00Z";
    expect(relativeTimeFormatter(date, now)).toBe("刚刚");
  });
});
