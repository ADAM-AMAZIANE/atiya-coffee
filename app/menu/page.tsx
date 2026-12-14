import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../../components/PageHero";
import MenuBrowser from "../../components/MenuBrowser";
import { BASE } from "../../lib/base";
import { SITE, waLink, WA_DEFAULT } from "../../lib/site";

export const metadata: Metadata = {
  title: "The Menu — Coffee, Matcha & Brunch in MAD",
  description:
    "Browse Atiya Coffee's full menu: Spanish latte, the famous crown-croissant iced latte, matcha, mocktails and all-day brunch. Filter by category, see indicative prices in MAD.",
  alternates: { canonical: `${BASE}/menu` },
  openGraph: {
    title: "The Menu | Atiya Coffee",
    description:
      "Your next favourite sip — coffee, signature iced drinks, matcha, mocktails and brunch. Indicative prices in MAD.",
    url: `${BASE}/menu`,
  },
};

export default function MenuPage() {
  return (
    <>
      <PageHero
        kicker="02 — The menu"
        title="Your next"
        em="favourite sip."
        sub="Everything the counter pours and plates, in one place. Filter by mood — prices are in dirhams and indicative: the counter always has the final word."
        imgSrc={`${BASE}/img/hotlatte.jpg`}
        imgAlt="Latte art with berries and cake at Atiya Coffee"
      >
        <Link className="btn btn-primary" href="/reserve">Reserve a table</Link>
        <a
          className="btn btn-ghost"
          href={waLink(WA_DEFAULT)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Order on WhatsApp
        </a>
        <Link className="btn btn-ghost" href="/menu/print">
          Download the menu (PDF)
        </Link>
      </PageHero>

      <section className="section">
        <MenuBrowser />

        <p className="menu-note">
          Prices in MAD are indicative and may change with the seasons — the
          counter confirms the final word. Today&apos;s specials live on the{" "}
          <a
            href={SITE.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            Menu highlight on Instagram&nbsp;↗
          </a>{" "}
          — or call{" "}
          <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>.
        </p>
      </section>
    </>
  );
}
