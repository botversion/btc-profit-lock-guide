import { useMemo, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUp, ArrowUpDown, ExternalLink, Search, Send, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { localizedPath, type Locale } from "@/lib/locales";
import type { WeeklyRankings } from "@/lib/rankings";
import { localizedRankBase, sortTraders, type SortDir, type SortKey } from "@/lib/site";
import { useTranslation } from "./LocaleLink";

const COLUMNS: { key: SortKey; label: string; numeric: boolean; fmt?: (v: number) => string }[] = [
  { key: "username", label: "Trader", numeric: false },
  { key: "profitPct", label: "Profit", numeric: true, fmt: (v) => `${v > 0 ? "+" : ""}${v.toFixed(1)}%` },
  { key: "winRate", label: "Win rate", numeric: true, fmt: (v) => `${v.toFixed(1)}%` },
  { key: "trades", label: "Trades", numeric: true, fmt: (v) => String(v) },
  { key: "maxDrawdown", label: "Max DD", numeric: true, fmt: (v) => `${v.toFixed(1)}%` },
];

const HOW = [
  { icon: Send, title: "Press Rank", text: "Click the Rank button on the bot's chart dashboard." },
  { icon: Trophy, title: "Stats are sent", text: "Your username, profit, win rate, trades and drawdown go to the ranking server." },
  { icon: Search, title: "See your place", text: "The weekly leaderboard updates and anyone can look you up by username." },
];

function profileRoute(locale: Locale) {
  if (locale === "fr") return "/fr/ranking/$username" as const;
  if (locale === "de") return "/de/ranking/$username" as const;
  return "/ranking/$username" as const;
}

export function Ranking({ data }: { data: WeeklyRankings }) {
  const { locale, t } = useTranslation();
  const [sortKey, setSortKey] = useState<SortKey>("profitPct");
  const [dir, setDir] = useState<SortDir>("desc");
  const [username, setUsername] = useState("");

  const ranked = useMemo(
    () => sortTraders(data.traders, "profitPct", "desc").map((trader, index) => ({ ...trader, place: index + 1 })),
    [data.traders],
  );
  const rows = useMemo(() => {
    const sorted = sortTraders(ranked, sortKey, dir);
    const placeOf = new Map(ranked.map((row) => [row.username, row.place]));
    return sorted.map((row) => ({ ...row, place: placeOf.get(row.username) ?? 0 }));
  }, [ranked, sortKey, dir]);

  function toggle(key: SortKey) {
    if (key === sortKey) setDir(dir === "asc" ? "desc" : "asc");
    else {
      setSortKey(key);
      setDir(key === "username" || key === "maxDrawdown" ? "asc" : "desc");
    }
  }

  function lookup(event: FormEvent) {
    event.preventDefault();
    const name = username.trim();
    if (!name) return;
    const path = `${localizedPath(locale, "/ranking")}/${encodeURIComponent(name)}`;
    window.open(path, "_blank", "noopener,noreferrer");
  }

  return (
    <div>
      <h2 className="text-xl font-bold">{t("How the Rank button works")}</h2>
      <ol className="mt-5 grid border-l border-t border-border md:grid-cols-3">
        {HOW.map(({ icon: Icon, title, text }, index) => (
          <li key={title} className="border-b border-r border-border p-6">
            <div className="flex items-center justify-between">
              <Icon className="h-5 w-5 text-primary" />
              <span className="font-mono text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
            </div>
            <h3 className="mt-5 font-bold">{t(title)}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{t(text)}</p>
          </li>
        ))}
      </ol>

      <div className="mt-14 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold">{t("This week's leaderboard")}</h2>
          <p className="mt-1 font-mono text-xs text-muted-foreground">{t("Week of")} {data.weekStart} · UTC</p>
        </div>
        <span className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
          <span className="h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
          {t("Live · click a column to sort")}
        </span>
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full min-w-[560px] text-sm">
            <caption className="sr-only">{t("Leaderboard, sortable by column")}</caption>
            <thead className="bg-surface font-mono text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left font-medium">#</th>
                {COLUMNS.map((column) => {
                  const active = column.key === sortKey;
                  const Icon = !active ? ArrowUpDown : dir === "asc" ? ArrowUp : ArrowDown;
                  return (
                    <th
                      key={column.key}
                      aria-sort={active ? (dir === "asc" ? "ascending" : "descending") : "none"}
                      className={`px-4 py-3 font-medium ${column.numeric ? "text-right" : "text-left"}`}
                    >
                      <button
                        type="button"
                        onClick={() => toggle(column.key)}
                        className={`inline-flex cursor-pointer items-center gap-1 uppercase transition-colors hover:text-foreground ${active ? "text-primary" : ""}`}
                      >
                        {t(column.label)}
                        <Icon className="h-3 w-3" />
                      </button>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="font-mono">
              {rows.map((row) => (
                <tr key={row.username} className="border-t border-border bg-card transition-colors hover:bg-accent">
                  <td className={`px-4 py-3 ${row.place <= 3 ? "text-primary" : "text-muted-foreground"}`}>{row.place}</td>
                  {COLUMNS.map((column) => {
                    const value = row[column.key];
                    const text = typeof value === "number" && column.fmt ? column.fmt(value) : String(value);
                    const tone = column.key === "profitPct"
                      ? row.profitPct >= 0 ? "text-signal" : "text-loss"
                      : column.key === "maxDrawdown" ? "text-loss" : "text-foreground";
                    return (
                      <td key={column.key} className={`px-4 py-3 ${column.numeric ? "text-right" : "text-left font-sans font-medium"} ${tone}`}>
                        {column.key === "username" ? (
                          <Link
                            to={profileRoute(locale)}
                            params={{ username: row.username }}
                            className="underline decoration-border underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
                          >
                            {row.username}
                          </Link>
                        ) : text}
                      </td>
                    );
                  })}
                </tr>
              ))}
              {rows.length === 0 && (
                <tr className="border-t border-border bg-card">
                  <td colSpan={COLUMNS.length + 1} className="px-6 py-16 text-center font-sans">
                    <Trophy className="mx-auto h-7 w-7 text-primary" />
                    <p className="mt-4 font-semibold">{t("No ranked traders yet")}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{t("The first verified EA submission will appear here.")}</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <form onSubmit={lookup} className="flex h-fit flex-col rounded-lg border border-border bg-card p-6">
          <h3 className="text-lg font-semibold">{t("Look up a trader")}</h3>
          <p className="mt-1.5 text-sm text-muted-foreground">{t("Opens the trader's ranking page in a new tab.")}</p>
          <label htmlFor="rank-username" className="mt-6 font-mono text-xs uppercase tracking-wider text-muted-foreground">{t("Username")}</label>
          <Input
            id="rank-username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            placeholder="satoshi_scan"
            className="mt-2 h-11 bg-background font-mono"
            autoComplete="off"
            maxLength={32}
          />
          <p className="mt-2 break-all font-mono text-xs text-muted-foreground">
            {localizedRankBase(locale)}
            <span className="text-primary">{username.trim() || "username"}</span>
          </p>
          <Button type="submit" variant="hero" size="lg" className="mt-6" disabled={!username.trim()}>
            <ExternalLink />{t("Open ranking")}
          </Button>
        </form>
      </div>
    </div>
  );
}
