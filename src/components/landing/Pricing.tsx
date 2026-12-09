import { ArrowRight, Check, KeyRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BOT_NAME, PRICING_PLANS } from "@/lib/site";
import { cn } from "@/lib/utils";
import { LocaleLink as Link, useTranslation } from "./LocaleLink";

export function Pricing() {
  const { t } = useTranslation();
  return (
    <>
      <div className="grid gap-5 md:grid-cols-2">
        {PRICING_PLANS.map((plan) => (
          <article key={plan.id} className={cn("relative flex min-w-0 flex-col rounded-lg border bg-card p-6", plan.id === "lifetime" ? "border-primary" : "border-border")}>
            <div className="flex min-h-14 flex-wrap items-start justify-between gap-2">
              <h2 className="text-xl font-bold">{t(plan.name)}</h2>
              {plan.id === "lifetime" && <span className="font-mono text-xs text-primary">{t("Best value")}</span>}
            </div>
            <p className="mt-6 font-display text-5xl font-bold text-foreground">${plan.price}</p>
            <p className="mt-3 text-sm font-medium text-primary">{t(plan.period)}</p>
            <p className="mt-2 text-xs text-muted-foreground">{t("Package total · USD")}</p>
            <div className="mt-7 border-t border-border pt-6 text-sm text-muted-foreground">{BOT_NAME}</div>
            <Button asChild variant={plan.id === "lifetime" ? "hero" : "terminal"} size="lg" className="mt-6 w-full">
              <Link to="/checkout" search={{ plan: plan.id }}>
                {t("Buy access")}<ArrowRight />
              </Link>
            </Button>
          </article>
        ))}
      </div>
      <p className="mt-8 flex items-center gap-3 rounded-lg border border-primary/40 bg-primary/5 p-4 text-sm">
        <KeyRound className="h-5 w-5 shrink-0 text-primary" />
        {t("An activation key is issued after your payment is confirmed.")}
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border pt-6 text-sm text-muted-foreground">
        <span className="font-mono text-xs uppercase text-foreground">{t("All plans")}</span>
        {["MetaTrader 5", "Signal scoring", "Profit locking", "Trade log"].map((feature) => (
          <span key={feature} className="flex items-center gap-2"><Check className="h-4 w-4 text-signal" />{t(feature)}</span>
        ))}
      </div>
    </>
  );
}

export function PricingBand() {
  const { t } = useTranslation();
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <p className="font-mono text-xs uppercase text-primary">{t("Pricing")}</p>
        <h2 className="mb-10 mt-4 text-3xl font-bold sm:text-4xl">{t("BTCBot packages")}</h2>
        <Pricing />
      </div>
    </section>
  );
}