import { z } from "zod";
import type { Trader } from "./site";

export const rankUsernameSchema = z
  .string()
  .trim()
  .min(1)
  .max(32)
  .regex(/^[A-Za-z0-9][A-Za-z0-9_.-]{0,31}$/, "Use letters, numbers, dots, dashes or underscores");

const numeric = (schema: z.ZodNumber) =>
  z.union([z.number(), z.string().trim().regex(/^-?\d+(?:\.\d+)?$/)])
    .transform((value) => Number(value))
    .pipe(schema);

const submissionSchema = z.object({
  username: rankUsernameSchema,
  profitPct: numeric(z.number().finite().min(-1_000_000).max(1_000_000)),
  winRate: numeric(z.number().finite().min(0).max(100)),
  trades: numeric(z.number().finite().int().min(0).max(1_000_000)),
  maxDrawdown: numeric(z.number().finite().min(0).max(100)),
});

export type RankSubmission = z.infer<typeof submissionSchema>;
export type RankingTrader = Trader & { submittedAt: string };
export type WeeklyRankings = { weekStart: string; traders: RankingTrader[] };
export type RankProfile = {
  weekStart: string;
  place: number;
  trader: RankingTrader;
};

function firstField(body: Record<string, unknown>, names: readonly string[]): unknown {
  for (const name of names) {
    if (body[name] !== undefined) return body[name];
  }
  return undefined;
}

/** Accept the EA's snake_case JSON as well as camelCase and form submissions. */
export function parseRankSubmission(input: unknown): RankSubmission {
  const body = z.record(z.string(), z.unknown()).parse(input);
  return submissionSchema.parse({
    username: body["username"],
    profitPct: firstField(body, ["profitPct", "profit_pct", "profit"]),
    winRate: firstField(body, ["winRate", "win_rate", "winrate"]),
    trades: firstField(body, ["trades", "trade_count"]),
    maxDrawdown: firstField(body, ["maxDrawdown", "max_drawdown", "max_dd", "drawdown"]),
  });
}

export function normalizeUsername(username: string): string {
  return username.trim().toLowerCase();
}

/** Weekly challenges reset on Monday at 00:00 UTC. */
export function currentWeekStart(now: Date): string {
  const daysSinceMonday = (now.getUTCDay() + 6) % 7;
  const monday = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - daysSinceMonday));
  return monday.toISOString().slice(0, 10);
}
