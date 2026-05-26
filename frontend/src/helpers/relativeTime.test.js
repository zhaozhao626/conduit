import relativeTime from "./relativeTime";

describe("relativeTime", () => {
  it("should return null for falsy input", () => {
    expect(relativeTime(null)).toBeNull();
    expect(relativeTime(undefined)).toBeNull();
    expect(relativeTime("")).toBeNull();
  });

  it("should return a string containing 最后编辑于", () => {
    const recentDate = new Date(Date.now() - 60 * 1000).toISOString();
    expect(relativeTime(recentDate)).toContain("最后编辑于");
  });

  it("should show minutes for recent times", () => {
    const fiveMinAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString();
    expect(relativeTime(fiveMinAgo)).toBe("最后编辑于 5 分钟前");
  });

  it("should show hours for times within a day", () => {
    const threeHoursAgo = new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString();
    expect(relativeTime(threeHoursAgo)).toBe("最后编辑于 3 小时前");
  });

  it("should show days for times within a month", () => {
    const tenDaysAgo = new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString();
    expect(relativeTime(tenDaysAgo)).toBe("最后编辑于 10 天前");
  });

  it("should show months for times within a year", () => {
    const twoMonthsAgo = new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString();
    expect(relativeTime(twoMonthsAgo)).toBe("最后编辑于 2 个月前");
  });

  it("should show years for old times", () => {
    const twoYearsAgo = new Date(Date.now() - 730 * 24 * 60 * 60 * 1000).toISOString();
    expect(relativeTime(twoYearsAgo)).toBe("最后编辑于 2 年前");
  });

  it("should show '刚刚' for times less than 1 minute", () => {
    const justNow = new Date(Date.now() - 30 * 1000).toISOString();
    expect(relativeTime(justNow)).toBe("最后编辑于 刚刚");
  });
});
