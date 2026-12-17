import { createFileRoute } from "@tanstack/react-router";
import { Checkout } from "@/components/landing/Checkout";
import { PageBody, PageHeader } from "@/components/landing/PageHeader";
import { isPlanId } from "@/lib/site";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/de/checkout")({
  validateSearch: (search: Record<string, unknown>): { plan?: import("@/lib/site").PlanId } =>
    isPlanId(search["plan"]) ? { plan: search["plan"] } : {},
  head: () => pageHead("de", "/checkout"),
  component: CheckoutPage,
});

function CheckoutPage() {
  const { plan } = Route.useSearch();
  return (
    <>
      <PageHeader index="08" eyebrow="Secure checkout" title="Choose your BTCBot access" lead="Choose your package and cryptocurrency, then review your order. Personal details come after confirmed payment. Preview only." />
      <PageBody><Checkout initialPlan={plan ?? "yearly"} /></PageBody>
    </>
  );
}
