import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import relativeTime from "./relativeTime";

describe("relativeTime", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2025-06-10T12:00:00Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("returns 'just now' for seconds ago", () => {
    expect(relativeTime("2025-06-10T11:59:30Z")).toBe("just now");
  });

  it("returns minutes ago", () => {
    expect(relativeTime("2025-06-10T11:55:00Z")).toBe("5 minutes ago");
  });

  it("returns '1 minute ago' (singular)", () => {
    expect(relativeTime("2025-06-10T11:59:00Z")).toBe("1 minute ago");
  });

  it("returns hours ago", () => {
    expect(relativeTime("2025-06-10T09:00:00Z")).toBe("3 hours ago");
  });

  it("returns '1 hour ago' (singular)", () => {
    expect(relativeTime("2025-06-10T11:00:00Z")).toBe("1 hour ago");
  });

  it("returns days ago", () => {
    expect(relativeTime("2025-06-08T12:00:00Z")).toBe("2 days ago");
  });

  it("returns months ago", () => {
    expect(relativeTime("2025-04-10T12:00:00Z")).toBe("2 months ago");
  });
});
