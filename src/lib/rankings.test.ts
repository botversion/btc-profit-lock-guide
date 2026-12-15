import { describe, expect, it } from "vitest";
import { currentWeekStart, normalizeUsername, parseRankSubmission } from "./rankings";

 describe("EA rank submissions", () => {
  it("accepts the EA snake_case summary", () => {
    expect(parseRankSubmission({
      username: "satoshi_scan",
      profit_pct: 38.4,
      win_rate: 64.2,
      trades: 412,
      max_drawdown: 6.1,
    })).toEqual({ username: "satoshi_scan", profitPct: 38.4, winRate: 64.2, trades: 412, maxDrawdown: 6.1 });
  });

  it("accepts numeric strings from MetaTrader form posts", () => {
    expect(parseRankSubmission({ username: "Bob", profitPct: "12.5", winRate: "55", trades: "20", max_dd: "4.5" }))
      .toMatchObject({ username: "Bob", profitPct: 12.5, winRate: 55, trades: 20, maxDrawdown: 4.5 });
  });

  it("rejects invalid win rates and drawdowns", () => {
    expect(() => parseRankSubmission({ username: "bob", profit_pct: 1, win_rate: 101, trades: 2, max_drawdown: 3 })).toThrow();
    expect(() => parseRankSubmission({ username: "bob", profit_pct: 1, win_rate: 50, trades: 2, max_drawdown: -1 })).toThrow();
  });

  it("rejects unsafe or empty usernames", () => {
    expect(() => parseRankSubmission({ username: "bob/admin", profit_pct: 1, win_rate: 50, trades: 2, max_drawdown: 3 })).toThrow();
    expect(() => parseRankSubmission({ username: "", profit_pct: 1, win_rate: 50, trades: 2, max_drawdown: 3 })).toThrow();
  });

  it("normalizes usernames for case-insensitive profile links", () => {
    expect(normalizeUsername("  Satoshi_Scan ")).toBe("satoshi_scan");
  });
});

describe("weekly challenge period", () => {
  it("starts on Monday in UTC", () => {
    expect(currentWeekStart(new Date("2026-12-15T13:46:00Z"))).toBe("2026-12-14");
    expect(currentWeekStart(new Date("2026-12-14T00:00:00Z"))).toBe("2026-12-14");
    expect(currentWeekStart(new Date("2026-12-13T23:59:59Z"))).toBe("2026-12-07");
  });
});
