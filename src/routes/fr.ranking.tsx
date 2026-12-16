import { createFileRoute, Outlet, useChildMatches } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { NextPage, PageBody, PageHeader } from "@/components/landing/PageHeader";
import { Ranking } from "@/components/landing/Ranking";
import { RankingError, RankingNotFound } from "@/components/landing/RankingStates";
import { pageHead } from "@/lib/page-head";
import { weeklyRankingsQueryOptions } from "@/lib/ranking-queries";

export const Route = createFileRoute("/fr/ranking")({
  loader: ({ context }) => context.queryClient.ensureQueryData(weeklyRankingsQueryOptions()),
  head: () => pageHead("fr", "/ranking"),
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
