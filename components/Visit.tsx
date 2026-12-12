"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const DAYS = [
  { day: "Monday", hours: "09:00 – 23:00" },
  { day: "Tuesday", hours: "09:00 – 23:00" },
  { day: "Wednesday", hours: "09:00 – 23:00" },
  { day: "Thursday", hours: "09:00 – 23:00" },
  { day: "Friday", hours: "09:00 – 23:00" },
  { day: "Saturday", hours: "09:00 – 23:00" },
  { day: "Sunday", hours: "09:00 – 23:00" },
];

export default function Visit() {
  const [todayIdx, setTodayIdx] = useState(0);
  useEffect(() => {
    setTodayIdx((new Date().getDay() + 6) % 7);
  }, []);

  return (
    <section className="section" id="visit">
      <span className="ghost-word" style={{ bottom: "0%", right: "-4%" }}>Tanger</span>

      <div className="section-head">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          Come say hi
        </motion.p>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          Find us in <em>Branes 2</em>
        </motion.h2>
      </div>

      <div className="visit-grid">
        <motion.div
          className="visit-info"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <div className="visit-row">
            <span className="vr-label">Address</span>
            <div>
              <h3>Rue Hammadi Ameziane, Branes 2</h3>
              <p>Tangier (Tanger), Morocco — tell your taxi “Branes 2, rue Hammadi Ameziane”.</p>
            </div>
          </div>

          <div className="visit-row">
            <span className="vr-label">Hours</span>
            <div>
              <table className="hours-table">
                <tbody>
                  {DAYS.map((d, i) => (
                    <tr key={d.day} className={i === todayIdx ? "today" : ""}>
                      <td>{d.day}{i === todayIdx ? " — today" : ""}</td>
                      <td>{d.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="visit-row">
            <span className="vr-label">Contact</span>
            <div>
              <h3>+212 6 60 65 62 13</h3>
              <p>
                <a href="tel:+212660656213">Call to book the swing table</a> — or just walk in.
              </p>
            </div>
          </div>

          <div className="visit-row">
            <span className="vr-label">Instagram</span>
            <div>
              <h3>@atiyacoffee</h3>
              <p>
                <a
                  href="https://www.instagram.com/atiyacoffee/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Daily menus, new bouquets & behind the counter — follow the story.
                </a>
              </p>
            </div>
          </div>

          <div className="visit-actions">
            <a className="btn btn-primary" href="tel:+212660656213">Call us</a>
            <a
              className="btn btn-ghost"
              href="https://www.google.com/maps/search/?api=1&query=Atiya+Coffee+Rue+Hammadi+Ameziane+Tanger"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Maps
            </a>
          </div>
        </motion.div>

        <motion.div
          className="visit-map"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <iframe
            title="Atiya Coffee on the map — Branes 2, Tangier"
            src="https://maps.google.com/maps?q=Atiya%20Coffee%20Rue%20Hammadi%20Ameziane%20Tanger&z=15&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </motion.div>
      </div>
    </section>
  );
}
