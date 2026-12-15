import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";
import { currentWeekStart, normalizeUsername, rankUsernameSchema, type RankingTrader } from "./rankings";

const PUBLIC_COLUMNS = "username, profit_pct, win_rate, trades, max_drawdown, submitted_at";

function publicClient(url: string, key: string) {
  return createClient<Database>(url, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
          headers.delete("Authorization");
        }
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

function mapTrader(row: {
  username: string;
  profit_pct: number;
  win_rate: number;
  trades: number;
  max_drawdown: number;
  submitted_at: string;
}): RankingTrader {
  return {
    username: row.username,
    profitPct: Number(row.profit_pct),
    winRate: Number(row.win_rate),
    trades: row.trades,
    maxDrawdown: Number(row.max_drawdown),
    submittedAt: row.submitted_at,
  };
}

export const getWeeklyRankings = createServerFn({ method: "GET" }).handler(async () => {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("Ranking service is not configured");

  const weekStart = currentWeekStart(new Date());
  const { data, error } = await publicClient(url, key)
    .from("weekly_rankings")
    .select(PUBLIC_COLUMNS)
    .eq("week_start", weekStart)
    .order("profit_pct", { ascending: false })
    .order("normalized_username", { ascending: true })
    .limit(500);
  if (error) {
    console.error("weekly rankings read failed", error.message);
    throw new Error("The leaderboard is temporarily unavailable");
  }
  return { weekStart, traders: (data ?? []).map(mapTrader) };
});

export const getRankProfile = createServerFn({ method: "GET" })
  .inputValidator((input) => z.object({ username: rankUsernameSchema }).parse(input))
  .handler(async ({ data }) => {
    const url = process.env["SUPABASE_URL"];
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
    if (!url || !key) throw new Error("Ranking service is not configured");

    const weekStart = currentWeekStart(new Date());
    const { data: rows, error } = await publicClient(url, key)
      .from("weekly_rankings")
      .select(PUBLIC_COLUMNS)
      .eq("week_start", weekStart)
      .order("profit_pct", { ascending: false })
      .order("normalized_username", { ascending: true })
      .limit(500);
    if (error) {
      console.error("rank profile read failed", error.message);
      throw new Error("The trader ranking is temporarily unavailable");
    }

    const normalized = normalizeUsername(data.username);
    const index = (rows ?? []).findIndex((row) => normalizeUsername(row.username) === normalized);
    if (index < 0) return null;
    const row = rows?.[index];
    if (!row) return null;
    return { weekStart, place: index + 1, trader: mapTrader(row) };
  });
