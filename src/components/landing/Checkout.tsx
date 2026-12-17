import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Coins, CreditCard, Landmark, Mail, ShieldCheck, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { BOT_NAME, getPricingPlan, PRICING_PLANS, type PlanId } from "@/lib/site";
import { buildOrderRequestUrl, COUNTRIES, CRYPTO_CURRENCIES, rankedPaymentMethods, type CryptoCurrency } from "@/lib/checkout";
import { cn } from "@/lib/utils";
import { LocaleLink as Link, useTranslation } from "./LocaleLink";

const METHOD_ICONS = { card: CreditCard, mobile: Smartphone, bank: Landmark, crypto: Coins } as const;

export function Checkout({ initialPlan }: { initialPlan: PlanId }) {
  const { t } = useTranslation();
  const [step, setStep] = useState(1);
  const [planId, setPlanId] = useState<PlanId>(initialPlan);
  const [countryCode, setCountryCode] = useState("SG");
  const [currency, setCurrency] = useState<CryptoCurrency>("BTC");
  const plan = getPricingPlan(planId);
  const methods = rankedPaymentMethods(countryCode);
  const country = COUNTRIES.find((candidate) => candidate.code === countryCode);
  const currencyName = CRYPTO_CURRENCIES.find((coin) => coin.id === currency)?.name ?? "Bitcoin (BTC)";
  const orderUrl = buildOrderRequestUrl({ plan, country: country?.name ?? "Another country", method: `Cryptocurrency — ${currencyName}` });

  return (
    <div>
      <div className="mb-8 flex gap-3 rounded-lg border border-primary/40 bg-primary/5 p-4 text-sm">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
        <div>
          <p className="font-semibold">{t("Checkout preview — no payment will be taken")}</p>
          <p className="mt-1 leading-relaxed text-muted-foreground">{t("Crypto payments will open when the payment gateway is connected. No wallet details or personal information are needed now.")}</p>
        </div>
      </div>
      <ol className="mb-8 grid grid-cols-2 rounded-lg border border-border" aria-label={t("Checkout progress")}>
        {["Package & payment", "Review"].map((label, index) => (
          <li key={label} className={cn("min-w-0 p-4", step === index + 1 && "bg-primary/5")}>
            <button type="button" disabled={index + 1 > step} onClick={() => setStep(index + 1)} aria-current={step === index + 1 ? "step" : undefined} className="flex items-center gap-2 text-left text-sm disabled:cursor-default">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-primary text-xs text-primary">{step > index + 1 ? <Check className="h-3 w-3" /> : index + 1}</span>
              {t(label)}
            </button>
          </li>
        ))}
      </ol>
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <section className="min-w-0 rounded-lg border border-border bg-card p-5 sm:p-7" aria-live="polite">
          {step === 1 ? (
            <div>
              <h2 className="text-2xl font-bold">{t("Choose your access package")}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{t("Every package includes the same bot and features.")}</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {PRICING_PLANS.map((option) => (
                  <button key={option.id} type="button" aria-pressed={planId === option.id} onClick={() => setPlanId(option.id)} className={cn("rounded-lg border p-4 text-left transition-colors", planId === option.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/50")}>
                    <span className="flex items-center justify-between gap-2"><span className="font-semibold">{t(option.name)}</span>{planId === option.id && <Check className="h-4 w-4 text-primary" />}</span>
                    <span className="mt-3 block font-display text-3xl font-bold">${option.price}<span className="ml-2 font-sans text-xs font-normal text-muted-foreground">USD</span></span>
                    <span className="mt-1 block text-xs text-muted-foreground">{t(option.period)}</span>
                  </button>
                ))}
              </div>
              <div className="mt-6 grid gap-2">
                <Label htmlFor="checkout-country">{t("Billing country")}</Label>
                <select id="checkout-country" autoComplete="country" value={countryCode} onChange={(event) => setCountryCode(event.target.value)} className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-1 focus:ring-ring">
                  {COUNTRIES.map((option) => <option key={option.code} value={option.code}>{t(option.name)}</option>)}
                </select>
              </div>
              <h3 className="mt-7 text-lg font-semibold">{t("Payment method")}</h3>
              <div className="mt-3 grid gap-3">
                {methods.map((method) => {
                  const Icon = METHOD_ICONS[method.id];
                  return (
                    <div key={method.id}>
                      <button type="button" disabled={!method.available} aria-pressed={method.available} className={cn("flex w-full items-start gap-3 rounded-lg border p-4 text-left", method.available ? "border-primary bg-primary/5" : "cursor-not-allowed border-border text-muted-foreground")}>
                        <Icon className="mt-0.5 h-5 w-5 shrink-0" />
                        <span className="min-w-0 flex-1"><span className="block font-semibold">{t(method.name)}</span><span className="mt-1 block text-sm">{t(method.description)}</span></span>
                        {method.available && <Check className="h-4 w-4 shrink-0 text-primary" />}
                      </button>
                      {method.available && (
                        <fieldset className="mt-3 mb-2">
                          <legend className="mb-2 text-sm text-muted-foreground">{t("Choose your cryptocurrency")}</legend>
                          <div className="grid grid-cols-3 gap-2">
                            {CRYPTO_CURRENCIES.map((coin) => (
                              <label key={coin.id} className={cn("flex cursor-pointer flex-col items-center gap-2 rounded-md border p-3 text-center text-sm", currency === coin.id ? "border-primary bg-primary/5" : "border-border")}>
                                <input type="radio" name="cryptocurrency" value={coin.id} checked={currency === coin.id} onChange={() => setCurrency(coin.id)} className="accent-primary" />
                                {t(coin.name)}
                              </label>
                            ))}
                          </div>
                        </fieldset>
                      )}
                    </div>
                  );
                })}
              </div>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{t("After payment is confirmed, we will ask for your name and email for order updates.")}</p>
              <Button variant="hero" size="lg" className="mt-6 w-full" onClick={() => setStep(2)}>{t("Review order")}<ArrowRight /></Button>
            </div>
          ) : (
            <div>
              <h2 className="text-2xl font-bold">{t("Review your order request")}</h2>
              <dl className="mt-6 divide-y divide-border border-y border-border text-sm">
                {[["Package", `${t(plan.name)} · ${t(plan.period)}`], ["Billing country", country ? t(country.name) : ""], ["Payment", currencyName], ["Package total", `$${plan.price} USD`]].map(([label, value]) => (
                  <div key={label} className="grid gap-1 py-3 sm:grid-cols-[150px_1fr]"><dt className="text-muted-foreground">{t(label ?? "")}</dt><dd className="break-words font-medium">{value}</dd></div>
                ))}
              </dl>
              <div className="mt-6 rounded-lg border border-primary/40 bg-primary/5 p-4">
                <h3 className="font-semibold">{t("Payment gateway coming soon")}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t("No payment address or exchange rate is available yet. Do not send funds. You can request payment instructions from support.")}</p>
              </div>
              <Button disabled variant="hero" size="lg" className="mt-6 w-full">{t("Pay with crypto — coming soon")}</Button>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t("After payment is confirmed, we will ask for your name and email for order updates.")}</p>
              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                <Button variant="terminal" size="lg" onClick={() => setStep(1)}><ArrowLeft />{t("Back")}</Button>
                <Button asChild variant="terminal" size="lg"><a href={orderUrl}><Mail />{t("Request payment instructions")}</a></Button>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{t("This opens your email app. It does not make a payment or confirm an order.")}</p>
            </div>
          )}
        </section>
        <aside className="rounded-lg border border-border bg-card p-6 lg:sticky lg:top-24">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">{t("Order summary")}</p>
          <h2 className="mt-4 text-lg font-bold">{BOT_NAME}</h2>
          <p className="mt-1 text-sm text-primary">{t(plan.name)} · {t(plan.period)}</p>
          <dl className="mt-6 grid gap-3 border-t border-border pt-5 text-sm">
            <div className="flex justify-between gap-4"><dt className="text-muted-foreground">{t("Billing country")}</dt><dd>{country ? t(country.name) : ""}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted-foreground">{t("Payment")}</dt><dd>{currencyName}</dd></div>
          </dl>
          <div className="mt-5 flex items-end justify-between gap-4 border-t border-border pt-5"><span className="text-sm text-muted-foreground">{t("Total")}</span><span className="font-display text-4xl font-bold">${plan.price}<span className="ml-1 font-sans text-xs font-normal text-muted-foreground">USD</span></span></div>
          <Link to="/pricing" className="mt-5 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" />{t("Back to plan comparison")}</Link>
        </aside>
      </div>
    </div>
  );
}
