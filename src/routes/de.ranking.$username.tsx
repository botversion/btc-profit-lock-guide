import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { TraderProfile } from "@/components/landing/TraderProfile";
import { RankingError, RankingNotFound } from "@/components/landing/RankingStates";
import { rankProfileHead } from "@/lib/rank-profile-head";
import { rankProfileQueryOptions } from "@/lib/ranking-queries";

export const Route = createFileRoute("/de/ranking/$username")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(rankProfileQueryOptions(params.username)),
  head: ({ loaderData }) => rankProfileHead("de", loaderData),
  component: RankProfilePage,
  errorComponent: RankingError,
  notFoundComponent: RankingNotFound,
});

function RankProfilePage() {
  const { username } = Route.useParams();
  const { data } = useSuspenseQuery(rankProfileQueryOptions(username));
  return <TraderProfile profile={data} />;
}
