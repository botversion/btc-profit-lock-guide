export const BOT_NAME = "BTCBot Weekly Challenge";
export const BOT_SHORT_NAME = "BTCBot";
export const SUPPORT_EMAIL = "xauscalper.version@gmail.com";
/** Logs the download, then serves the current bot file (uploaded in the admin dashboard). */
/** Not linked publicly: buyers receive an activation key after payment. */
export const DOWNLOAD_PATH = "/api/public/download";
export const DOWNLOAD_FILENAME = "BTCBot.mq5";
export const DOCUMENTATION_URL = "https://drive.google.com/file/d/1g_fgZAz4q_AznOYU5xGmehzJQQMsy78r/view";
export const DOCUMENTATION_PREVIEW_URL = "https://drive.google.com/file/d/1g_fgZAz4q_AznOYU5xGmehzJQQMsy78r/preview";
/** The EA posts summaries to /ranking; public profiles live at RANK_BASE + username. */
export const RANK_ORIGIN = "https://btcweeklychallenge.space";
export const RANK_BASE = `${RANK_ORIGIN}/ranking/`;
/** Address users allow in MT5 WebRequest settings so the Rank button can submit. */
export const RANK_ALLOW_URL = RANK_ORIGIN;

export function localizedRankBase(locale: "en" | "fr" | "de"): string {
  return locale === "en" ? RANK_BASE : `${RANK_ORIGIN}/${locale}/ranking/`;
}

/** The bot's indicator rates every setup on this scale. */
export const SIGNAL_MIN = 3;
export const SIGNAL_MAX = 8;
/** Lowest signal score the bot opens a trade on. */
export const SIGNAL_TRADE_MIN = 4;

/** USD totals for each package, not monthly rates for longer packages. */
export const PRICING_PLANS = [
  { id: "monthly", name: "Monthly", price: 1000, months: 1, period: "1 month" },
  { id: "yearly", name: "Yearly", price: 5000, months: 12, period: "12 months" },
] as const;

export type PricingPlan = (typeof PRICING_PLANS)[number];
export type PlanId = PricingPlan["id"];

export function isPlanId(value: unknown): value is PlanId {
  return typeof value === "string" && PRICING_PLANS.some((plan) => plan.id === value);
}

export function getPricingPlan(id: PlanId): PricingPlan {
  return PRICING_PLANS.find((plan) => plan.id === id) ?? PRICING_PLANS[0];
}


export const PAGES = [
  { to: "/features", label: "Features", index: "01", blurb: "Stops, scoring, profit locking, loss limits, dashboard and trade log." },
  { to: "/download", label: "Download", index: "02", blurb: "Get the .mq5 file and check what you need to run it." },
  { to: "/install", label: "Install", index: "03", blurb: "Seven steps from MetaTrader 5 to your first scan." },
  { to: "/ranking", label: "Ranking", index: "04", blurb: "Press Rank, climb the weekly leaderboard, look up any trader." },
  { to: "/faq", label: "FAQ", index: "05", blurb: "Common questions and the risk notice." },
  { to: "/documentation", label: "Documentation", index: "06", blurb: "Read the bot documentation." },
  { to: "/pricing", label: "Pricing", index: "07", blurb: "Monthly, six-month and yearly bot packages." },
] as const;

export type PagePath = (typeof PAGES)[number]["to"];

export function buildRankUrl(username: string, base: string = RANK_BASE): string | null {
  const name = username.trim();
  if (!name) return null;
  return base + encodeURIComponent(name);
}

export type Trader = {
  username: string;
  profitPct: number;
  winRate: number;
  trades: number;
  maxDrawdown: number;
};

export type SortKey = keyof Trader;
export type SortDir = "asc" | "desc";

export function sortTraders(rows: readonly Trader[], key: SortKey, dir: SortDir): Trader[] {
  const sign = dir === "asc" ? 1 : -1;
  return [...rows].sort((a, b) => {
    const x = a[key];
    const y = b[key];
    if (typeof x === "string" && typeof y === "string") return x.localeCompare(y) * sign;
    return ((x as number) - (y as number)) * sign;
  });
}

