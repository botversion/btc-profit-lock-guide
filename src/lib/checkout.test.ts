import { describe, expect, it } from "vitest";
import { buildOrderRequestUrl, COUNTRIES, CRYPTO_CURRENCIES, rankedPaymentMethods } from "./checkout";
import { getPricingPlan } from "./site";

describe("checkout payment availability", () => {
  it.each([...COUNTRIES.map((country) => country.code), "UNKNOWN"])("allows only crypto for %s", (country) => {
    const methods = rankedPaymentMethods(country);
    expect(methods.filter((method) => method.available).map((method) => method.id)).toEqual(["crypto"]);
    expect(methods.filter((method) => !method.available).map((method) => method.id)).toEqual(["card", "bank", "mobile"]);
    expect(methods.filter((method) => !method.available).every((method) => method.description === "Not available in your region")).toBe(true);
  });

  it("accepts exactly Bitcoin, USDT and USDC", () => {
    expect(CRYPTO_CURRENCIES.map((coin) => coin.id)).toEqual(["BTC", "USDT", "USDC"]);
  });
});

describe("order request", () => {
  it("keeps the selected package total, duration and cryptocurrency", () => {
    const url = decodeURIComponent(buildOrderRequestUrl({ plan: getPricingPlan("yearly"), country: "Singapore", method: "Cryptocurrency — USDC" }));
    expect(url).toContain("Package total: $5000 USD");
    expect(url).toContain("Duration: 12 months");
    expect(url).toContain("Preferred payment method: Cryptocurrency — USDC");
    expect(url).toContain("No online payment has been made.");
  });

  it("does not request name or email before payment", () => {
    const url = decodeURIComponent(buildOrderRequestUrl({ plan: getPricingPlan("monthly"), country: "Singapore", method: "Cryptocurrency — Bitcoin (BTC)" }));
    expect(url).not.toContain("Name:");
    expect(url).not.toContain("Email:");
    expect(url).toContain("Package total: $1000 USD");
  });
});
