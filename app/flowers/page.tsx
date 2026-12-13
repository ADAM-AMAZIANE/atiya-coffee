import type { Metadata } from "next";
import PageHero from "../../components/PageHero";
import FlowersContent from "../../components/FlowersContent";
import { BASE } from "../../lib/base";

export const metadata: Metadata = {
  title: "The Flower Bar — Build Your Own Bouquet",
  description:
    "Atiya Coffee's DIY flower bar in Tangier: pick your stems, wrap your bouquet with the counter's help and sip a latte while you build. Bouquet packages from 80 MAD.",
  alternates: { canonical: `${BASE}/flowers` },
  openGraph: {
    title: "The Flower Bar | Atiya Coffee",
    description:
      "Pick your flowers, create your bouquet and enjoy a coffee while you do it — the Atiya flower bar experience.",
    url: `${BASE}/flowers`,
  },
};

export default function FlowersPage() {
  return (
    <>
      <PageHero
        kicker="03 — Experience"
        title="Create something"
        em="beautiful."
        sub="One of Atiya's biggest differentiators: a real DIY flower bar. Pick your flowers, create your bouquet and enjoy a coffee while you do it."
        imgSrc={`${BASE}/img/flowerbar.jpg`}
        imgAlt="The DIY flower bar at Atiya Coffee with buckets of fresh stems"
      />
      <FlowersContent />
    </>
  );
}
