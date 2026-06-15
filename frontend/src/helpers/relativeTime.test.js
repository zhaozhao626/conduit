import { describe, it, expect } from "vitest";
import relativeTime from "./relativeTime";

describe("relativeTime", () => {
  it("returns 'just now' for very recent dates", () => {
    const now = new Date().toISOString();
    expect(relativeTime(now)).toBe("just now");
  });

  it("returns minutes ago", () => {
    const fiveMinAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString();
    expect(relativeTime(fiveMinAgo)).toBe("5 minutes ago");
  });

  it("returns singular minute ago", () => {
    const oneMinAgo = new Date(Date.now() - 60 * 1000).toISOString();
    expect(relativeTime(oneMinAgo)).toBe("1 minute ago");
  });

  it("returns hours ago", () => {
    const threeHoursAgo = new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString();
    expect(relativeTime(threeHoursAgo)).toBe("3 hours ago");
  });

  it("returns singular hour ago", () => {
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    expect(relativeTime(oneHourAgo)).toBe("1 hour ago");
  });

  it("returns days ago", () => {
    const fiveDaysAgo = new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString();
    expect(relativeTime(fiveDaysAgo)).toBe("5 days ago");
  });

  it("returns months ago", () => {
    const twoMonthsAgo = new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString();
    expect(relativeTime(twoMonthsAgo)).toBe("2 months ago");
  });

  it("returns empty string for null input", () => {
    expect(relativeTime(null)).toBe("");
  });

  it("returns empty string for undefined input", () => {
    expect(relativeTime(undefined)).toBe("");
  });
});
