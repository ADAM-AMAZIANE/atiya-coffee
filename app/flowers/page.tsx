import type { Metadata } from "next";
import PageHero from "../../components/PageHero";
import FlowersContent from "../../components/FlowersContent";
import { BASE } from "../../lib/base";

export const metadata: Metadata = {
  title: "The Flower Bar",
  description:
    "Atiya Coffee's flower bar in Tangier: pick fresh stems from the buckets, have your bouquet wrapped by hand and enjoy your coffee while it's made. Ask about bouquets on WhatsApp.",
  alternates: { canonical: `${BASE}/flowers` },
  openGraph: {
    title: "The Flower Bar | Atiya Coffee",
    description:
      "Pick your flowers, have your bouquet wrapped and enjoy a coffee while you're here — the Atiya flower bar.",
    url: `${BASE}/flowers`,
  },
};

export default function FlowersPage() {
  return (
    <>
      <PageHero
        kicker="03 — Experience"
        title="Fresh stems,"
        em="wrapped by hand."
        sub="By the coffee counter sits our little flower bar — buckets of fresh stems, kraft paper and ribbon. Pick your flowers, sip your latte, leave with a bouquet."
        imgSrc={`${BASE}/img/flowerbar.jpg`}
        imgAlt="The flower bar at Atiya Coffee with buckets of fresh stems"
      />
      <FlowersContent />
    </>
  );
}
