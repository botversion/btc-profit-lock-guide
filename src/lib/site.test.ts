import { describe, expect, it } from "vitest";
import { buildRankUrl, PRICING_PLANS, sortTraders, type Trader } from "./site";

describe("Package prices", () => {
  it("charges $59 total for one month", () => {
    expect(PRICING_PLANS.find((plan) => plan.id === "monthly")).toMatchObject({ price: 59, months: 1 });
  });
  it("charges $79 total for six months", () => {
    expect(PRICING_PLANS.find((plan) => plan.id === "six-months")).toMatchObject({ price: 79, months: 6 });
  });
  it("charges $119 total for one year", () => {
    expect(PRICING_PLANS.find((plan) => plan.id === "yearly")).toMatchObject({ price: 119, months: 12 });
  });
});

describe("username lookup", () => {
  it("opens rankBase followed by the username", () => {
    expect(buildRankUrl("satoshi", "https://rank.example.com/u/")).toBe(
      "https://rank.example.com/u/satoshi",
    );
  });
  it("trims spaces and refuses an empty username", () => {
    expect(buildRankUrl("  bob  ", "https://r.io/")).toBe("https://r.io/bob");
    expect(buildRankUrl("   ", "https://r.io/")).toBeNull();
  });
});

describe("leaderboard sorting", () => {
  const rows: Trader[] = [
    { username: "b", profitPct: 5, winRate: 70, trades: 10, maxDrawdown: 2 },
    { username: "a", profitPct: 20, winRate: 50, trades: 30, maxDrawdown: 9 },
  ];
  it("sorts by profit descending", () => {
    expect(sortTraders(rows, "profitPct", "desc").map((r) => r.username)).toEqual(["a", "b"]);
  });
  it("sorts by username ascending", () => {
    expect(sortTraders(rows, "username", "asc").map((r) => r.username)).toEqual(["a", "b"]);
  });
  it("sorts by win rate descending", () => {
    expect(sortTraders(rows, "winRate", "desc").map((r) => r.username)).toEqual(["b", "a"]);
  });
});
