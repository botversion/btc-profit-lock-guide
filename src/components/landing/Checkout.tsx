import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Coins,
  CreditCard,
  Landmark,
  Mail,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  BOT_NAME,
  equivalentMonthlyPrice,
  getPricingPlan,
  PRICING_PLANS,
  type PlanId,
} from "@/lib/site";
import {
  buildOrderRequestUrl,
  COUNTRIES,
  rankedPaymentMethods,
  type PaymentMethodId,
} from "@/lib/checkout";
import { cn } from "@/lib/utils";
import { LocaleLink as Link, useTranslation } from "./LocaleLink";

const METHOD_ICONS = {
  card: CreditCard,
  mobile: Smartphone,
  bank: Landmark,
  crypto: Coins,
} as const;

export function Checkout({ initialPlan }: { initialPlan: PlanId }) {
  const { t } = useTranslation();
  const [step, setStep] = useState(1);
  const [planId, setPlanId] = useState<PlanId>(initialPlan);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("SG");
  const [methodId, setMethodId] = useState<PaymentMethodId>("mobile");

  const plan = getPricingPlan(planId);
  const methods = useMemo(() => rankedPaymentMethods(countryCode), [countryCode]);
  const country = COUNTRIES.find((candidate) => candidate.code === countryCode) ?? COUNTRIES[COUNTRIES.length - 1];
  const selectedMethod = methods.find((method) => method.id === methodId) ?? methods[0];
  const orderUrl = buildOrderRequestUrl({
    plan,
    name,
    email,
    country: country?.name ?? "Another country",
    method: selectedMethod?.name ?? "Card",
  });

  function changeCountry(nextCountry: string) {
    setCountryCode(nextCountry);
    setMethodId(rankedPaymentMethods(nextCountry)[0]?.id ?? "card");
  }

  const steps = ["Package", "Your details", "Payment", "Review"];

  return (
    <div>
      <div className="mb-8 flex gap-3 rounded-lg border border-primary/40 bg-primary/5 p-4 text-sm">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
        <div>
          <p className="font-semibold text-foreground">{t("Checkout preview — no payment will be taken")}</p>
          <p className="mt-1 leading-relaxed text-muted-foreground">
            {t("Explore the complete purchase flow. Do not enter card, bank or wallet details. The secure payment gateway will be connected later.")}
          </p>
        </div>
      </div>

      <ol className="mb-10 grid grid-cols-4 border-l border-t border-border" aria-label={t("Checkout progress")}>
        {steps.map((label, index) => {
          const number = index + 1;
          const active = number === step;
          const complete = number < step;
          return (
            <li key={label} className={cn("min-w-0 border-b border-r border-border px-2 py-3 sm:px-4", active && "bg-primary/5")}>
              <button
                type="button"
                disabled={number > step}
                onClick={() => setStep(number)}
                aria-current={active ? "step" : undefined}
                className="flex w-full min-w-0 flex-col items-start gap-1 text-left disabled:cursor-default sm:flex-row sm:items-center sm:gap-2"
              >
                <span className={cn("grid h-6 w-6 shrink-0 place-items-center rounded-full border font-mono text-[11px]", active ? "border-primary bg-primary text-primary-foreground" : complete ? "border-signal text-signal" : "border-border text-muted-foreground")}>
                  {complete ? <Check className="h-3.5 w-3.5" /> : number}
                </span>
                <span className={cn("truncate text-[11px] font-medium sm:text-sm", active ? "text-foreground" : "text-muted-foreground")}>{t(label)}</span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <section className="min-w-0 rounded-lg border border-border bg-card p-5 sm:p-7" aria-live="polite">
          {step === 1 && (
            <div>
              <p className="section-eyebrow">{t("Step 1")}</p>
              <h2 className="mt-3 text-2xl font-bold">{t("Choose your access package")}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{t("Every package includes the same bot and features.")}</p>
              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                {PRICING_PLANS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={planId === option.id}
                    onClick={() => setPlanId(option.id)}
                    className={cn("rounded-lg border p-4 text-left transition-colors", planId === option.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/50")}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="font-semibold">{t(option.name)}</span>
                      {planId === option.id && <Check className="h-4 w-4 text-primary" />}
                    </span>
                    <span className="mt-4 block font-display text-3xl font-bold">${option.price}</span>
                    <span className="mt-1 block text-xs text-muted-foreground">{t(option.period)}</span>
                  </button>
                ))}
              </div>
              <Button variant="hero" size="lg" className="mt-7 w-full sm:w-auto" onClick={() => setStep(2)}>
                {t("Continue to your details")}<ArrowRight />
              </Button>
            </div>
          )}

          {step === 2 && (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setStep(3);
              }}
            >
              <p className="section-eyebrow">{t("Step 2")}</p>
              <h2 className="mt-3 text-2xl font-bold">{t("Where should we send your order?")}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{t("Your country ranks the most relevant payment options first.")}</p>
              <div className="mt-7 grid gap-5">
                <div className="grid gap-2">
                  <Label htmlFor="checkout-name">{t("Full name")}</Label>
                  <Input id="checkout-name" className="h-11" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="checkout-email">{t("Email address")}</Label>
                  <Input id="checkout-email" className="h-11" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="checkout-country">{t("Billing country")}</Label>
                  <select
                    id="checkout-country"
                    autoComplete="country"
                    value={countryCode}
                    onChange={(event) => changeCountry(event.target.value)}
                    className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none focus:ring-1 focus:ring-ring"
                  >
                    {COUNTRIES.map((option) => <option key={option.code} value={option.code}>{t(option.name)}</option>)}
                  </select>
                </div>
              </div>
              <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                <Button type="button" variant="terminal" size="lg" onClick={() => setStep(1)}><ArrowLeft />{t("Back")}</Button>
                <Button type="submit" variant="hero" size="lg">{t("Continue to payment")}<ArrowRight /></Button>
              </div>
            </form>
          )}

          {step === 3 && (
            <div>
              <p className="section-eyebrow">{t("Step 3")}</p>
              <h2 className="mt-3 text-2xl font-bold">{t("Choose a preferred payment method")}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{t("Ranked for your region. Final availability depends on the payment gateway.")}</p>
              <div className="mt-7 grid gap-3">
                {methods.map((method, index) => {
                  const Icon = METHOD_ICONS[method.id];
                  return (
                    <button
                      key={method.id}
                      type="button"
                      aria-pressed={methodId === method.id}
                      onClick={() => setMethodId(method.id)}
                      className={cn("flex items-start gap-4 rounded-lg border p-4 text-left transition-colors", methodId === method.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/50")}
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-border text-primary"><Icon className="h-5 w-5" /></span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold">{t(method.name)}</span>
                          {index === 0 && <span className="rounded-sm bg-primary/10 px-2 py-0.5 font-mono text-[10px] uppercase text-primary">{t("Recommended")}</span>}
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{t(method.description)}</span>
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{t("Preview only: no payment credentials are collected and selecting a method does not start a transaction.")}</p>
              <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                <Button type="button" variant="terminal" size="lg" onClick={() => setStep(2)}><ArrowLeft />{t("Back")}</Button>
                <Button type="button" variant="hero" size="lg" onClick={() => setStep(4)}>{t("Review order")}<ArrowRight /></Button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <p className="section-eyebrow">{t("Step 4")}</p>
              <h2 className="mt-3 text-2xl font-bold">{t("Review your order request")}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{t("Check the details, then send the request to support for payment instructions.")}</p>
              <dl className="mt-7 divide-y divide-border border-y border-border text-sm">
                {[
                  ["Package", `${t(plan.name)} · ${t(plan.period)}`],
                  ["Name", name],
                  ["Email address", email],
                  ["Billing country", country ? t(country.name) : ""],
                  ["Payment", selectedMethod ? t(selectedMethod.name) : ""],
                  ["Package total", `$${plan.price} USD`],
                ].map(([label, value]) => (
                  <div key={label} className="grid gap-1 py-3 sm:grid-cols-[150px_1fr] sm:gap-4">
                    <dt className="text-muted-foreground">{t(label ?? "")}</dt>
                    <dd className="break-words font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 rounded-lg border border-border bg-background p-4">
                <h3 className="font-semibold">{t("After real payments are connected")}</h3>
                <ul className="mt-3 grid gap-2 text-sm text-muted-foreground">
                  <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" />{t("The gateway confirms the payment securely.")}</li>
                  <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" />{t("Your package access is recorded for the selected duration.")}</li>
                  <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" />{t("The bot download unlocks automatically after confirmation.")}</li>
                </ul>
              </div>
              <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                <Button type="button" variant="terminal" size="lg" onClick={() => setStep(3)}><ArrowLeft />{t("Back")}</Button>
                <Button asChild variant="hero" size="lg">
                  <a href={orderUrl}><Mail />{t("Email order request")}</a>
                </Button>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{t("Your email app will open with these details. No payment has been made and no download entitlement has been created.")}</p>
            </div>
          )}
        </section>

        <aside className="rounded-lg border border-border bg-card p-6 lg:sticky lg:top-24">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">{t("Order summary")}</p>
          <h2 className="mt-4 text-lg font-bold">{BOT_NAME}</h2>
          <p className="mt-1 text-sm text-primary">{t(plan.name)} · {t(plan.period)}</p>
          <dl className="mt-6 grid gap-3 border-t border-border pt-5 text-sm">
            <div className="flex items-center justify-between gap-4"><dt className="text-muted-foreground">{t("Equivalent monthly")}</dt><dd>${equivalentMonthlyPrice(plan).toFixed(2)}</dd></div>
            <div className="flex items-center justify-between gap-4"><dt className="text-muted-foreground">{t("Billing country")}</dt><dd>{country ? t(country.name) : ""}</dd></div>
            <div className="flex items-center justify-between gap-4"><dt className="text-muted-foreground">{t("Payment")}</dt><dd>{selectedMethod ? t(selectedMethod.name) : ""}</dd></div>
          </dl>
          <div className="mt-5 flex items-end justify-between gap-4 border-t border-border pt-5">
            <span className="text-sm text-muted-foreground">{t("Total")}</span>
            <span className="font-display text-4xl font-bold">${plan.price}<span className="ml-1 font-sans text-xs font-normal text-muted-foreground">USD</span></span>
          </div>
          <Link to="/pricing" className="mt-5 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />{t("Back to plan comparison")}
          </Link>
        </aside>
      </div>
    </div>
  );
}
