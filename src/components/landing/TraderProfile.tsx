import { ArrowLeft, CalendarDays, Trophy } from "lucide-react";
import type { RankProfile } from "@/lib/rankings";
import { LocaleLink, useTranslation } from "./LocaleLink";
import { PageBody, PageHeader } from "./PageHeader";

export function TraderProfile({ profile }: { profile: RankProfile }) {
  const { t } = useTranslation();
  const { trader } = profile;
  const submitted = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(new Date(trader.submittedAt));
  const metrics = [
    { label: "Profit", value: `${trader.profitPct > 0 ? "+" : ""}${trader.profitPct.toFixed(1)}%`, tone: trader.profitPct >= 0 ? "text-signal" : "text-loss" },
    { label: "Win rate", value: `${trader.winRate.toFixed(1)}%`, tone: "text-foreground" },
    { label: "Trades", value: String(trader.trades), tone: "text-foreground" },
    { label: "Max DD", value: `${trader.maxDrawdown.toFixed(1)}%`, tone: "text-loss" },
  ];

  return (
    <>
      <PageHeader
        index="04"
        eyebrow="Weekly ranking"
        title={trader.username}
        lead={<span>{t("Current weekly rank")} <strong className="text-primary">#{profile.place}</strong> · {t("Week of")} {profile.weekStart}</span>}
      />
      <PageBody>
        <LocaleLink to="/ranking" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
          <ArrowLeft className="h-4 w-4" />{t("Back to leaderboard")}
        </LocaleLink>

        <section aria-labelledby="trader-rank-title" className="mt-8 border border-border bg-card p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-primary">
                <Trophy className="h-6 w-6" />
              </span>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">{t("Current weekly rank")}</p>
                <h2 id="trader-rank-title" className="mt-1 text-3xl font-bold">#{profile.place}</h2>
              </div>
            </div>
            <p className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <CalendarDays className="h-4 w-4" />{t("Updated")} {submitted} UTC
            </p>
          </div>
          <dl className="mt-8 grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map((metric) => (
              <div key={metric.label} className="border-b border-r border-border p-5">
                <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{t(metric.label)}</dt>
                <dd className={`mt-2 font-mono text-2xl font-semibold ${metric.tone}`}>{metric.value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{t("Stats are submitted by the trader's EA. Past results do not guarantee future performance.")}</p>
      </PageBody>
    </>
  );
}
