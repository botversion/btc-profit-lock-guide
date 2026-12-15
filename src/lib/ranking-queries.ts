import { queryOptions } from "@tanstack/react-query";
import { notFound } from "@tanstack/react-router";
import { getRankProfile, getWeeklyRankings } from "./rankings.functions";

export function weeklyRankingsQueryOptions() {
  return queryOptions({
    queryKey: ["weekly-rankings"],
    queryFn: () => getWeeklyRankings(),
    staleTime: 15_000,
    refetchInterval: 30_000,
  });
}

export function rankProfileQueryOptions(username: string) {
  return queryOptions({
    queryKey: ["rank-profile", username.toLowerCase()],
    queryFn: async () => {
      const profile = await getRankProfile({ data: { username } });
      if (!profile) throw notFound();
      return profile;
    },
    staleTime: 15_000,
    refetchInterval: 30_000,
  });
}
