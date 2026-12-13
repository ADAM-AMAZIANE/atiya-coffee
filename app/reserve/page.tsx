import type { Metadata } from "next";
import PageHero from "../../components/PageHero";
import ReserveForm from "../../components/ReserveForm";
import { BASE } from "../../lib/base";

export const metadata: Metadata = {
  title: "Reserve a Table — Swing Seats & Flower Corners",
  description:
    "Book your table at Atiya Coffee in Branes 2, Tangier: pick a date, time and number of guests, then send the request straight to the café on WhatsApp. Swing tables go fast.",
  alternates: { canonical: `${BASE}/reserve` },
  openGraph: {
    title: "Reserve a Table | Atiya Coffee",
    description:
      "Pick a date, choose a time, tell us how many — your reservation lands on the café's WhatsApp in one tap.",
    url: `${BASE}/reserve`,
  },
};

export default function ReservePage() {
  return (
    <>
      <PageHero
        kicker="Reserve"
        title="Save your"
        em="little corner."
        sub="Choose a day, a time and your table — the swing seats go first. Your request opens in WhatsApp, already written for you; press send and the counter confirms."
        imgSrc={`${BASE}/img/swings.jpg`}
        imgAlt="The swing seats on the terrace at Atiya Coffee"
      />
      <section className="section reserve-section">
        <ReserveForm />
      </section>
    </>
  );
}
