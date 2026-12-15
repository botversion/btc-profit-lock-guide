import { useRouter } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { LocaleLink, useTranslation } from "./LocaleLink";

export function RankingError() {
  const router = useRouter();
  const { t } = useTranslation();
  return (
    <div role="alert" className="mx-auto max-w-2xl px-5 py-24 text-center">
      <h1 className="text-2xl font-bold">{t("The leaderboard could not be loaded")}</h1>
      <p className="mt-3 text-muted-foreground">{t("Please try again in a moment.")}</p>
      <Button className="mt-6" variant="hero" onClick={() => void router.invalidate()}>{t("Try again")}</Button>
    </div>
  );
}

export function RankingNotFound() {
  const { t } = useTranslation();
  return (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">404</p>
      <h1 className="mt-3 text-2xl font-bold">{t("Trader not found this week")}</h1>
      <p className="mt-3 text-muted-foreground">{t("Check the username or ask the trader to press Rank on their EA.")}</p>
      <Button asChild className="mt-6" variant="hero">
        <LocaleLink to="/ranking">{t("Back to leaderboard")}</LocaleLink>
      </Button>
    </div>
  );
}
