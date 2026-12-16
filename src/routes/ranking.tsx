import { createFileRoute, Outlet, useChildMatches } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { NextPage, PageBody, PageHeader } from "@/components/landing/PageHeader";
import { Ranking } from "@/components/landing/Ranking";
import { RankingError, RankingNotFound } from "@/components/landing/RankingStates";
import { pageHead } from "@/lib/page-head";
import { weeklyRankingsQueryOptions } from "@/lib/ranking-queries";
import { currentWeekStart, normalizeUsername, parseRankSubmission } from "@/lib/rankings";
import { buildRankUrl } from "@/lib/site";

const MAX_BODY_LENGTH = 16_384;
const NO_STORE = { "Cache-Control": "no-store" };

export const Route = createFileRoute("/ranking")({
  server: {
    handlers: {
      // The EA posts to the same public address traders use for the leaderboard.
      POST: async ({ request }) => {
        const configuredKey = process.env["RANK_SUBMISSION_SECRET"];
        if (!configuredKey) {
          return Response.json({ ok: false, error: "Rank submissions are not configured" }, { status: 503, headers: NO_STORE });
        }
        const authorization = request.headers.get("authorization");
        const submittedKey = request.headers.get("x-rank-key")
          ?? (authorization?.startsWith("Bearer ") ? authorization.slice(7) : null);
        if (!submittedKey) {
          return Response.json({ ok: false, error: "A rank key is required" }, { status: 401, headers: NO_STORE });
        }
        const { timingSafeEqual } = await import("node:crypto");
        const expected = Buffer.from(configuredKey);
        const actual = Buffer.from(submittedKey);
        if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) {
          return Response.json({ ok: false, error: "Invalid rank key" }, { status: 401, headers: NO_STORE });
        }

        const contentLength = Number(request.headers.get("content-length") ?? 0);
        if (contentLength > MAX_BODY_LENGTH) {
          return Response.json({ ok: false, error: "Submission too large" }, { status: 413, headers: NO_STORE });
        }
        const raw = await request.text();
        if (raw.length > MAX_BODY_LENGTH) {
          return Response.json({ ok: false, error: "Submission too large" }, { status: 413, headers: NO_STORE });
        }

        let input: unknown;
        try {
          if (request.headers.get("content-type")?.includes("application/x-www-form-urlencoded")) {
            input = Object.fromEntries(new URLSearchParams(raw));
          } else {
            input = JSON.parse(raw);
          }
        } catch {
          return Response.json({ ok: false, error: "Invalid JSON submission" }, { status: 400, headers: NO_STORE });
        }

        let submission;
        try {
          submission = parseRankSubmission(input);
        } catch {
          return Response.json({ ok: false, error: "Invalid ranking stats" }, { status: 400, headers: NO_STORE });
        }

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data, error } = await supabaseAdmin
          .from("weekly_rankings")
          .upsert({
            week_start: currentWeekStart(new Date()),
            username: submission.username,
            normalized_username: normalizeUsername(submission.username),
            profit_pct: submission["profitPct"],
            win_rate: submission["winRate"],
            trades: submission["trades"],
            max_drawdown: submission["maxDrawdown"],
            submitted_at: new Date().toISOString(),
          }, { onConflict: "week_start,normalized_username" })
          .select("username")
          .single();
        if (error) {
          console.error("rank submission failed", error.message);
          return Response.json({ ok: false, error: "Ranking update failed" }, { status: 503, headers: NO_STORE });
        }

        const rankUrl = buildRankUrl(data.username);
        return Response.json({ ok: true, username: data.username, rank_url: rankUrl, rankUrl }, { headers: NO_STORE });
      },
    },
  },
  loader: ({ context }) => context.queryClient.ensureQueryData(weeklyRankingsQueryOptions()),
  head: () => pageHead("en", "/ranking"),
  component: RankingPage,
  errorComponent: RankingError,
  notFoundComponent: RankingNotFound,
});

function RankingPage() {
  const childMatches = useChildMatches();
  const { data } = useSuspenseQuery(weeklyRankingsQueryOptions());
  if (childMatches.length > 0) return <Outlet />;
  return (
    <>
      <PageHeader index="04" eyebrow="Weekly ranking" title="Compete every week." lead="Press Rank on your chart to post your stats. The leaderboard resets every week." />
      <PageBody>
        <Ranking data={data} />
        <NextPage to="/faq" label="FAQ & risk notice" />
      </PageBody>
    </>
  );
}
