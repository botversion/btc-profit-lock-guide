import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import { PageBody, PageHeader } from "@/components/landing/PageHeader";
import { Pricing } from "@/components/landing/Pricing";

export const Route = createFileRoute("/fr/pricing")({
  head: () => pageHead("fr", "/pricing"),
  component: PricingPage,
});

function PricingPage() {
  return <><PageHeader index="07" eyebrow="Pricing" title="BTCBot packages" /><PageBody><Pricing /></PageBody></>;
}