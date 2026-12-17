import { BOT_NAME, SUPPORT_EMAIL, type PricingPlan } from "./site";

export type PaymentMethodId = "card" | "mobile" | "bank" | "crypto";

export type PaymentMethod = {
  id: PaymentMethodId;
  name: string;
  description: string;
  available: boolean;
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

export const CRYPTO_CURRENCIES = [
  { id: "BTC", name: "Bitcoin (BTC)" },
  { id: "USDT", name: "USDT" },
  { id: "USDC", name: "USDC" },
] as const;

export type CryptoCurrency = (typeof CRYPTO_CURRENCIES)[number]["id"];

/** Only crypto can be selected; live processing awaits the payment gateway. */
export function rankedPaymentMethods(_countryCode: string): PaymentMethod[] {
  return (["crypto", "card", "bank", "mobile"] as const).map((id) => ({
    id,
    name: METHOD_NAMES[id],
    available: id === "crypto",
    description: id === "crypto" ? "We accept Bitcoin (BTC), USDT and USDC." : "Not available in your region",
  }));
}

export function buildOrderRequestUrl(input: {
  plan: PricingPlan;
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
    `Country: ${input.country}`,
    `Preferred payment method: ${input.method}`,
    "",
    "No online payment has been made. Please send payment instructions.",
  ].join("\n");
  return `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
