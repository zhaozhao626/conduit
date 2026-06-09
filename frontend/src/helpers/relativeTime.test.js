import { describe, it, expect } from "vitest";
import relativeTime from "./relativeTime";

describe("relativeTime", () => {
  const base = new Date("2026-06-09T12:00:00.000Z").getTime();

  it("should return '刚刚' for 30 seconds ago", () => {
    const date = new Date(base - 30 * 1000).toISOString();
    expect(relativeTime(date, base)).toBe("刚刚");
  });

  it("should return 'X 分钟前' for 5 minutes ago", () => {
    const date = new Date(base - 5 * 60 * 1000).toISOString();
    expect(relativeTime(date, base)).toBe("5 分钟前");
  });

  it("should return 'X 小时前' for 3 hours ago", () => {
    const date = new Date(base - 3 * 60 * 60 * 1000).toISOString();
    expect(relativeTime(date, base)).toBe("3 小时前");
  });

  it("should return 'X 天前' for 7 days ago", () => {
    const date = new Date(base - 7 * 24 * 60 * 60 * 1000).toISOString();
    expect(relativeTime(date, base)).toBe("7 天前");
  });

  it("should return 'X 个月前' for 2 months ago", () => {
    const date = new Date(base - 60 * 24 * 60 * 60 * 1000).toISOString();
    expect(relativeTime(date, base)).toBe("2 个月前");
  });

  it("should return 'X 年前' for 1 year ago", () => {
    const date = new Date(base - 365 * 24 * 60 * 60 * 1000).toISOString();
    expect(relativeTime(date, base)).toBe("1 年前");
  });

  it("should return null for null/undefined/empty string", () => {
    expect(relativeTime(null, base)).toBeNull();
    expect(relativeTime(undefined, base)).toBeNull();
    expect(relativeTime("", base)).toBeNull();
  });

  it("should return '刚刚' for a future date", () => {
    const date = new Date(base + 60 * 60 * 1000).toISOString();
    expect(relativeTime(date, base)).toBe("刚刚");
  });
});
