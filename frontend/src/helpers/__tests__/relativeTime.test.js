import { afterEach, beforeEach, describe, expect, it } from "vitest";
import relativeTime from "../relativeTime";

describe("relativeTime", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2025-01-15T12:00:00Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("should return 'just now' for less than 1 minute ago", () => {
    const date = new Date("2025-01-15T11:59:30Z");
    expect(relativeTime(date)).toBe("just now");
  });

  it("should return minutes ago for less than 60 minutes", () => {
    const date = new Date("2025-01-15T11:55:00Z");
    expect(relativeTime(date)).toBe("5 minutes ago");
  });

  it("should use singular 'minute' for 1 minute", () => {
    const date = new Date("2025-01-15T11:59:00Z");
    expect(relativeTime(date)).toBe("1 minute ago");
  });

  it("should return hours ago for less than 24 hours", () => {
    const date = new Date("2025-01-15T09:00:00Z");
    expect(relativeTime(date)).toBe("3 hours ago");
  });

  it("should use singular 'hour' for 1 hour", () => {
    const date = new Date("2025-01-15T11:00:00Z");
    expect(relativeTime(date)).toBe("1 hour ago");
  });

  it("should return days ago for 24+ hours", () => {
    const date = new Date("2025-01-13T12:00:00Z");
    expect(relativeTime(date)).toBe("2 days ago");
  });

  it("should use singular 'day' for 1 day", () => {
    const date = new Date("2025-01-14T12:00:00Z");
    expect(relativeTime(date)).toBe("1 day ago");
  });

  it("should handle ISO string input", () => {
    expect(relativeTime("2025-01-15T11:00:00Z")).toBe("1 hour ago");
  });
});
