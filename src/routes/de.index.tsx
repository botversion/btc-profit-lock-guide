import { pageHead } from "@/lib/page-head";
import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/landing/Hero";
import { PricingBand } from "@/components/landing/Pricing";
import { Explore, TradeFlow } from "@/components/landing/HomeSections";

export const Route = createFileRoute("/de/")({
  head: () => pageHead("de", "/"),
  component: Index,
});

function Index() {
  return (
    <>
      <PricingBand />
      <Hero />
      <TradeFlow />
      <Explore />
    </>
  );
}
