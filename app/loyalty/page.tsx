import type { Metadata } from "next";
import PageHero from "../../components/PageHero";
import LoyaltyCard from "../../components/LoyaltyCard";
import { BASE } from "../../lib/base";

export const metadata: Metadata = {
  title: "The Atiya Circle — 9 Coffees, the 10th Is Free",
  description:
    "The Atiya Circle loyalty card: every coffee earns a petal stamp, and when the card is full your next drink is on the house. Track your stamps digitally between visits.",
  alternates: { canonical: `${BASE}/loyalty` },
  openGraph: {
    title: "The Atiya Circle | Atiya Coffee",
    description: "Nine coffees, the tenth is ours. Pick up your circle card at the counter.",
    url: `${BASE}/loyalty`,
  },
};

const STEPS = [
  {
    num: "01",
    title: "Pick up a card",
    text: "Ask at the counter on your next visit — it fits next to your bookmark.",
  },
  {
    num: "02",
    title: "Collect petal stamps",
    text: "One stamp per drink, any drink — lattes, matcha, mocktails, everything counts.",
  },
  {
    num: "03",
    title: "Claim your gift",
    text: "At ten petals, your next coffee is on the house. عطية means gift, after all.",
  },
];

const FAQ = [
  {
    q: "Does the digital card replace the paper one?",
    a: "No — the paper card stamped at the counter stays the official one. The digital card here is a companion so you always know how many petals you have.",
  },
  {
    q: "Do all drinks count?",
    a: "Yes — every drink on the menu earns a stamp, hot or iced, coffee or not.",
  },
  {
    q: "What if I lose my paper card?",
    a: "Show your digital progress at the counter and the team will sort you out — the circle is about coming back, not about paperwork.",
  },
  {
    q: "Does it expire?",
    a: "Your petals stay valid for three months from your first stamp.",
  },
];

export default function LoyaltyPage() {
  return (
    <>
      <PageHero
        kicker="The Atiya Circle"
        title="Nine coffees,"
        em="the tenth is ours."
        sub="A loyalty card built like the café itself: small, warm and generous. Collect a petal for every drink — when the card is full, your next coffee is a gift."
        imgSrc={`${BASE}/img/latte2.jpg`}
        imgAlt="The crown-croissant latte at Atiya Coffee"
      />

      <section className="section loyalty-main">
        <LoyaltyCard />

        <div className="circle-how">
          {STEPS.map((s) => (
            <div className="fb-step" key={s.num}>
              <span className="num">{s.num}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="faq">
          {FAQ.map((f) => (
            <details key={f.q} className="faq-item">
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
