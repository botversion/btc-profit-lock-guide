import { BOT_NAME, SUPPORT_EMAIL, type PricingPlan } from "./site";

export type PaymentMethodId = "card" | "mobile" | "bank" | "crypto";

export type PaymentMethod = {
  id: PaymentMethodId;
  name: string;
  description: string;
};

export const COUNTRIES = [
  { code: "SG", name: "Singapore", mobile: "PayNow, GrabPay, Apple Pay or Google Pay", bank: "Local Singapore bank transfer" },
  { code: "MY", name: "Malaysia", mobile: "GrabPay, Apple Pay or Google Pay", bank: "FPX online banking" },
  { code: "ID", name: "Indonesia", mobile: "GoPay, OVO or DANA", bank: "Local Indonesian bank transfer" },
  { code: "IN", name: "India", mobile: "UPI or a supported mobile wallet", bank: "Local Indian bank transfer" },
  { code: "GB", name: "United Kingdom", mobile: "Apple Pay or Google Pay", bank: "UK bank transfer" },
  { code: "DE", name: "Germany", mobile: "Apple Pay or Google Pay", bank: "SEPA bank transfer" },
  { code: "FR", name: "France", mobile: "Apple Pay or Google Pay", bank: "SEPA bank transfer" },
  { code: "NL", name: "Netherlands", mobile: "Apple Pay or Google Pay", bank: "iDEAL or SEPA bank transfer" },
  { code: "BE", name: "Belgium", mobile: "Apple Pay or Google Pay", bank: "Bancontact or SEPA bank transfer" },
  { code: "US", name: "United States", mobile: "Apple Pay or Google Pay", bank: "ACH bank transfer" },
  { code: "CA", name: "Canada", mobile: "Apple Pay or Google Pay", bank: "Canadian bank transfer" },
  { code: "AU", name: "Australia", mobile: "Apple Pay or Google Pay", bank: "Australian bank transfer" },
  { code: "OTHER", name: "Another country", mobile: "Apple Pay, Google Pay or a supported wallet", bank: "International bank transfer" },
] as const;

const METHOD_NAMES: Record<PaymentMethodId, string> = {
  card: "Card",
  mobile: "Mobile payments",
  bank: "Bank transfer",
  crypto: "Cryptocurrency",
};

const REGIONAL_RANKS: Record<string, readonly PaymentMethodId[]> = {
  SG: ["mobile", "card", "bank", "crypto"],
  MY: ["mobile", "bank", "card", "crypto"],
  ID: ["mobile", "bank", "card", "crypto"],
  IN: ["mobile", "bank", "card", "crypto"],
  DE: ["card", "bank", "mobile", "crypto"],
  FR: ["card", "bank", "mobile", "crypto"],
  NL: ["bank", "card", "mobile", "crypto"],
  BE: ["bank", "card", "mobile", "crypto"],
};

const DEFAULT_RANK: readonly PaymentMethodId[] = ["card", "mobile", "bank", "crypto"];

/** A checkout-preview preference order, not a promise of gateway availability. */
export function rankedPaymentMethods(countryCode: string): PaymentMethod[] {
  const country = COUNTRIES.find((candidate) => candidate.code === countryCode) ?? COUNTRIES[COUNTRIES.length - 1];
  const rank = REGIONAL_RANKS[countryCode] ?? DEFAULT_RANK;
  return rank.map((id) => ({
    id,
    name: METHOD_NAMES[id],
    description:
      id === "mobile"
        ? country?.mobile ?? "Apple Pay, Google Pay or a supported wallet"
        : id === "bank"
          ? country?.bank ?? "International bank transfer"
          : id === "card"
            ? "Visa, Mastercard and supported card networks"
            : "BTC, USDT or USDC through a supported provider",
  }));
}

export function buildOrderRequestUrl(input: {
  plan: PricingPlan;
  name: string;
  email: string;
  country: string;
  method: string;
}): string {
  const subject = `${BOT_NAME} order request — ${input.plan.name}`;
  const body = [
    "Hello, I would like to order BTCBot Weekly Challenge.",
    "",
    `Package: ${input.plan.name}`,
    `Duration: ${input.plan.period}`,
    `Package total: $${input.plan.price} USD`,
    `Name: ${input.name.trim()}`,
    `Email: ${input.email.trim()}`,
    `Country: ${input.country}`,
    `Preferred payment method: ${input.method}`,
    "",
    "No online payment has been made. Please send payment instructions.",
  ].join("\n");
  return `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
