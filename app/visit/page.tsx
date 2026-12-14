import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../../components/PageHero";
import HoursTable from "../../components/HoursTable";
import { BASE } from "../../lib/base";
import { SITE, MAPS_URL, MAPS_EMBED, waLink, WA_DEFAULT } from "../../lib/site";

export const metadata: Metadata = {
  title: "Visit Us — Branes 2, Tangier",
  description:
    "Find Atiya Coffee at Rue Hammadi Ameziane, Branes 2, Tangier. Open every day 09:00–23:00. Call, WhatsApp or just walk in — swing seats, a flower bar and shelves of books.",
  alternates: { canonical: `${BASE}/visit` },
  openGraph: {
    title: "Visit Atiya Coffee | Branes 2, Tangier",
    description:
      "Your little corner in Tangier — directions, hours, phone and WhatsApp.",
    url: `${BASE}/visit`,
  },
};

const SOCIALS = [
  {
    label: "Instagram",
    handle: SITE.socials.instagramHandle,
    href: SITE.socials.instagram,
    note: "Daily menus, new bouquets & behind the counter.",
  },
  {
    label: "TikTok",
    handle: SITE.socials.tiktokHandle,
    href: SITE.socials.tiktok,
    note: "The café in motion — swings, petals and latte pours.",
  },
  {
    label: "WhatsApp",
    handle: SITE.phoneDisplay,
    href: waLink(WA_DEFAULT),
    note: "Reservations, bouquet orders, quick questions.",
  },
];

export default function VisitPage() {
  return (
    <>
      <PageHero
        kicker="04 — Visit us"
        title="Your little corner"
        em="in Tangier."
        sub="Rue Hammadi Ameziane, Branes 2 — tell your taxi the street name and follow the flower window."
        imgSrc={`${BASE}/img/exterior.jpg`}
        imgAlt="The flower window facade of Atiya Coffee in Branes 2, Tangier"
      >
        <a className="btn btn-primary" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
          Open in Google Maps
        </a>
        <Link className="btn btn-ghost" href="/reserve">Reserve a table</Link>
      </PageHero>

      <section className="section visit-full">
        <div className="visit-grid">
          <div className="visit-info">
            <div className="visit-row">
              <span className="vr-label">Address</span>
              <div>
                <h3>{SITE.address.street}, {SITE.address.area}</h3>
                <p>
                  {SITE.address.city} ({SITE.nameAr}) — a few minutes from the
                  city centre, look for the swings and the flower window.
                </p>
              </div>
            </div>

            <div className="visit-row">
              <span className="vr-label">Hours</span>
              <div>
                <HoursTable />
                <p className="hours-note">
                  Hours follow the café&apos;s own announcements and can vary on
                  public holidays and during Ramadan — a quick{" "}
                  <a href={`tel:${SITE.phoneTel}`}>call</a> or{" "}
                  <a href={waLink(WA_DEFAULT)} target="_blank" rel="noopener noreferrer">WhatsApp</a>{" "}
                  confirms today&apos;s times.
                </p>
              </div>
            </div>

            <div className="visit-row">
              <span className="vr-label">Contact</span>
              <div>
                <h3>
                  <a className="tel-link" href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>
                </h3>
                <p>
                  Call or <a href={waLink(WA_DEFAULT)} target="_blank" rel="noopener noreferrer">WhatsApp us</a>{" "}
                  to book the swing table — or just walk in.
                </p>
              </div>
            </div>

            <div className="visit-row">
              <span className="vr-label">Follow</span>
              <div className="social-list">
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    className="social-row"
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <b>{s.label} — {s.handle}</b>
                    <span>{s.note}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="visit-row">
              <span className="vr-label">The space</span>
              <div>
                <p>
                  Wooden swings on ropes, a DIY flower bar by the window and a
                  library corner stacked with novels — three simple joys in one
                  small room. Come for a latte, leave with a bouquet.
                </p>
              </div>
            </div>
          </div>

          <div className="visit-map">
            <iframe
              title="Atiya Coffee on the map — Branes 2, Tangier"
              src={MAPS_EMBED}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  );
}
