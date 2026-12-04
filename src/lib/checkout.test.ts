import { describe, expect, it } from "vitest";
import { buildOrderRequestUrl, rankedPaymentMethods } from "./checkout";
import { getPricingPlan } from "./site";

describe("regional payment ranking", () => {
  it("ranks mobile payments first for Singapore", () => {
    expect(rankedPaymentMethods("SG").map((method) => method.id)).toEqual(["mobile", "card", "bank", "crypto"]);
  });

  it("ranks bank transfer first for the Netherlands", () => {
    expect(rankedPaymentMethods("NL").map((method) => method.id)).toEqual(["bank", "card", "mobile", "crypto"]);
  });

  it("ranks cards first for the United States", () => {
    expect(rankedPaymentMethods("US").map((method) => method.id)).toEqual(["card", "mobile", "bank", "crypto"]);
  });

  it("always shows all four payment categories", () => {
    expect(rankedPaymentMethods("UNKNOWN")).toHaveLength(4);
  });
});

describe("order request", () => {
  it("keeps the selected package total and duration", () => {
    const url = buildOrderRequestUrl({
      plan: getPricingPlan("six-months"),
      name: "Test Buyer",
      email: "buyer@example.com",
      country: "Singapore",
      method: "Mobile payments",
    });
    expect(decodeURIComponent(url)).toContain("Package total: $79 USD");
    expect(decodeURIComponent(url)).toContain("Duration: 6 months");
    expect(decodeURIComponent(url)).toContain("No online payment has been made.");
  });
});
