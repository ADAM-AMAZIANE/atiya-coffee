"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SITE, waLink } from "../lib/site";
import { casablancaNow } from "../lib/hours";

/**
 * Table reservation — no backend needed: the form composes a neat message
 * and hands it to WhatsApp (wa.me) as a pre-filled chat to the café.
 */
export default function ReserveForm() {
  const today = useMemo(() => casablancaNow(), []);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(2);
  const [seating, setSeating] = useState("Any table");
  const [notes, setNotes] = useState("");
  const [sent, setSent] = useState(false);

  const times = useMemo(() => {
    const out: string[] = [];
    for (let h = SITE.hours.open; h < SITE.hours.close; h++) {
      out.push(`${String(h).padStart(2, "0")}:00`);
      out.push(`${String(h).padStart(2, "0")}:30`);
    }
    return out;
  }, []);

  const minDate = new Date();
  const iso = (d: Date) => d.toISOString().slice(0, 10);
  const todayIso = iso(minDate);

  const message = useMemo(() => {
    const lines = [
      `Hello Atiya! I'd like to reserve a table.`,
      ``,
      `Name: ${name || "—"}`,
      `Date: ${date || "—"}`,
      `Time: ${time || "—"}`,
      `Guests: ${guests}`,
      `Seating: ${seating}`,
    ];
    if (phone.trim()) lines.push(`Phone: ${phone.trim()}`);
    if (notes.trim()) lines.push(`Notes: ${notes.trim()}`);
    return lines.join("\n");
  }, [name, phone, date, time, guests, seating, notes]);

  const ready = name.trim() && date && time;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ready) return;
    window.open(waLink(message), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <motion.form
      className="reserve-form"
      onSubmit={submit}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="form-grid">
        <label className="field">
          <span>Your name *</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Salma"
            required
            autoComplete="name"
          />
        </label>

        <label className="field">
          <span>Phone (optional)</span>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+212 …"
            autoComplete="tel"
          />
        </label>

        <label className="field">
          <span>Date *</span>
          <input
            type="date"
            value={date}
            min={todayIso}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </label>

        <label className="field">
          <span>Time *</span>
          <select value={time} onChange={(e) => setTime(e.target.value)} required>
            <option value="" disabled>Choose a time</option>
            {times.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
            <option value="Late evening">Later — we&apos;ll close around 23:00</option>
          </select>
        </label>

        <label className="field">
          <span>Guests</span>
          <select value={guests} onChange={(e) => setGuests(Number(e.target.value))}>
            {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "guest" : "guests"}
              </option>
            ))}
            <option value="11">10+ — a small event</option>
          </select>
        </label>

        <label className="field">
          <span>Seating</span>
          <select value={seating} onChange={(e) => setSeating(e.target.value)}>
            <option>Any table</option>
            <option>The swing table</option>
            <option>Window seat</option>
            <option>Flower-bar table</option>
            <option>Quiet corner (with the books)</option>
          </select>
        </label>

        <label className="field field-wide">
          <span>Anything else?</span>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="A birthday, a laptop corner, an anniversary bouquet…"
          />
        </label>
      </div>

      <div className="preview-box">
        <b>Your request, ready to send</b>
        <pre>{message}</pre>
      </div>

      <div className="reserve-actions">
        <button className="btn btn-primary btn-send" type="submit" disabled={!ready}>
          Send on WhatsApp
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
            <path d="M3 11.5 21 3l-4.5 18-5.3-6.2L3 11.5Zm8.2 3.3.6 3.9L15 12.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
        </button>
        <span className="reserve-alt">
          No WhatsApp? Call{" "}
          <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>
        </span>
      </div>

      {sent && (
        <motion.p
          className="reserve-ok"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          role="status"
        >
          WhatsApp should be open with your request — just press send and the
          counter will confirm. See you in Branes 2!
        </motion.p>
      )}
    </motion.form>
  );
}
