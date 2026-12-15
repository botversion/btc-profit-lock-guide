import type { Locale } from "./locales";
import type { RankProfile } from "./rankings";
import { BOT_NAME } from "./site";

export function rankProfileHead(locale: Locale, profile: RankProfile | undefined) {
  const username = profile?.trader.username;
  const title = username ? `${username} · #${profile.place} — ${BOT_NAME}` : `Trader ranking — ${BOT_NAME}`;
  const description = !profile
    ? "This trader ranking is unavailable."
    : locale === "fr"
      ? `${username} est classé n°${profile.place} cette semaine : ${profile.trader.profitPct.toFixed(1)} % de gain, ${profile.trader.winRate.toFixed(1)} % de réussite et ${profile.trader.trades} transactions.`
      : locale === "de"
        ? `${username} ist diese Woche auf Platz ${profile.place}: ${profile.trader.profitPct.toFixed(1)} % Gewinn, ${profile.trader.winRate.toFixed(1)} % Gewinnquote und ${profile.trader.trades} Trades.`
        : `${username} is ranked #${profile.place} this week with ${profile.trader.profitPct.toFixed(1)}% profit, ${profile.trader.winRate.toFixed(1)}% win rate and ${profile.trader.trades} trades.`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
      ...(!profile ? [{ name: "robots", content: "noindex" }] : []),
    ],
  };
}
