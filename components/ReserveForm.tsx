"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SITE, waLink } from "../lib/site";
import { casablancaNow } from "../lib/hours";

/**
 * Table reservation — a proper booking flow, exactly as a guest thinks:
 * guests → date → time → details, then the whole request is composed into
 * a WhatsApp chat with the counter. No backend yet, so NOTHING here claims
 * to check live availability: times are opening-hours slots the team
 * confirms on WhatsApp ("preferred time", never "available time").
 *
 * After sending, the form is replaced by a confirmation state that spells
 * out the truth: the REQUEST is prepared, but the table is only confirmed
 * once the café replies on WhatsApp.
 */
const STEPS = ["Guests", "Date", "Time", "Details"] as const;

const SEATING = [
  "Any table",
  "The swing table",
  "Window seat",
  "Flower-bar table",
  "Quiet corner (with the books)",
];

export default function ReserveForm() {
  const now = useMemo(() => casablancaNow(), []);
  const [step, setStep] = useState(0);
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [seating, setSeating] = useState(SEATING[0]);
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [sent, setSent] = useState(false);

  // Dates resolve in the café's timezone (Africa/Casablanca), not UTC —
  // toISOString() would return "yesterday" during the first hour after
  // local midnight, letting guests pick a day in the past.
  const isoCasablanca = (d: Date) =>
    new Intl.DateTimeFormat("en-CA", {
      timeZone: "Africa/Casablanca",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(d); // YYYY-MM-DD
  const todayIso = isoCasablanca(new Date());
  const maxIso = useMemo(
    () => isoCasablanca(new Date(Date.now() + 60 * 24 * 3600 * 1000)),
    []
  );

  // Opening-hours slots — for today, only times still ahead (a real check).
  const times = useMemo(() => {
    const out: string[] = [];
    for (let h = SITE.hours.open; h < SITE.hours.close; h++) {
      out.push(`${String(h).padStart(2, "0")}:00`);
      out.push(`${String(h).padStart(2, "0")}:30`);
    }
    const isToday = date === todayIso;
    return isToday ? out.filter((t) => t > now.hhmm) : out;
  }, [date, todayIso, now.hhmm]);

  const digits = phone.replace(/\D/g, "");

  const validate = (s: number): string[] => {
    const errs: string[] = [];
    if (s === 1 && !date) errs.push("Pick a date for your visit.");
    if (s === 2 && !time) errs.push("Pick a preferred time.");
    if (s === 3) {
      if (!name.trim()) errs.push("Tell us who to welcome — your name.");
      if (digits.length < 9) errs.push("Add a phone number we can reach (9+ digits).");
    }
    return errs;
  };

  const next = () => {
    const errs = validate(step);
    setErrors(errs);
    if (errs.length === 0) setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };
  const back = () => {
    setErrors([]);
    setStep((s) => Math.max(s - 1, 0));
  };

  const dateLabel = useMemo(() => {
    if (!date) return "";
    const d = new Date(`${date}T12:00:00`);
    return d.toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
  }, [date]);

  const message = useMemo(() => {
    const lines = [
      "Hello Atiya! I'd like to reserve a table.",
      "",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Date: ${dateLabel}`,
      `Preferred time: ${time}`,
      `Guests: ${guests}`,
      `Seating: ${seating}`,
    ];
    if (notes.trim()) lines.push(`Notes: ${notes.trim()}`);
    lines.push("", "Could you confirm the table is free? Thank you!");
    return lines.join("\n");
  }, [name, phone, dateLabel, time, guests, seating, notes]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(3);
    setErrors(errs);
    if (errs.length > 0) return;
    window.open(waLink(message), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const reset = () => {
    setSent(false);
    setStep(0);
    setGuests(2);
    setDate("");
    setTime("");
    setName("");
    setPhone("");
    setSeating(SEATING[0]);
    setNotes("");
    setErrors([]);
  };

  // ——— confirmation state: request sent ≠ table confirmed ———————
  if (sent) {
    return (
      <motion.div
        className="reserve-confirm"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        role="status"
      >
        <div className="rc-badge" aria-hidden>
          <svg viewBox="0 0 52 52" className="rc-check">
            <circle className="rc-circle" cx="26" cy="26" r="23" fill="none" />
            <path className="rc-tick" d="M15 27.5l7.5 7.5L37.5 20" fill="none" />
          </svg>
        </div>
        <p className="rc-kicker">Request prepared</p>
        <h3 className="rc-title">
          Your reservation request has been prepared.
        </h3>
        <p className="rc-lede">
          WhatsApp should have opened with your message — press <b>send</b> in
          the chat. <strong>Your table is confirmed once our team replies</strong>,
          so keep an eye on WhatsApp — we usually answer within minutes during
          opening hours.
        </p>

        <dl className="rc-summary" aria-label="Your request summary">
          <div><dt>Name</dt><dd>{name.trim()}</dd></div>
          <div><dt>Date</dt><dd>{dateLabel}</dd></div>
          <div><dt>Preferred time</dt><dd>{time}</dd></div>
          <div><dt>Guests</dt><dd>{guests === 9 ? "9+ (small event)" : guests}</dd></div>
          <div><dt>Seating</dt><dd>{seating}</dd></div>
          {notes.trim() && <div><dt>Notes</dt><dd>{notes.trim()}</dd></div>}
        </dl>

        <div className="rc-actions">
          <a className="btn btn-primary" href={waLink(message)} target="_blank" rel="noopener noreferrer">
            Open WhatsApp again
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
              <path d="M3 11.5 21 3l-4.5 18-5.3-6.2L3 11.5Zm8.2 3.3.6 3.9L15 12.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
          </a>
          <a className="btn btn-ghost" href={`tel:${SITE.phoneTel}`}>
            Call {SITE.phoneDisplay}
          </a>
          <button type="button" className="btn btn-ghost" onClick={reset}>
            Make another request
          </button>
        </div>
        <p className="rc-note">
          Nothing is charged or blocked yet — the counter holds your table
          only after confirming on WhatsApp.
        </p>
      </motion.div>
    );
  }

  return (
    <form className="reserve-form" onSubmit={submit} noValidate>
      {/* ——— progress ——— */}
      <ol className="rs-progress" aria-label={`Step ${step + 1} of ${STEPS.length}`}>
        {STEPS.map((label, i) => (
          <li
            key={label}
            className={`rs-dot ${i === step ? "now" : ""} ${i < step ? "done" : ""}`}
            aria-current={i === step ? "step" : undefined}
          >
            <span className="rs-dot-num">{i < step ? "✓" : `0${i + 1}`}</span>
            <span className="rs-dot-label">{label}</span>
          </li>
        ))}
      </ol>

      <div className="rs-panel-wrap">
        <AnimatePresence mode="wait">
          {/* ——— step 1 · guests ——— */}
          {step === 0 && (
            <motion.fieldset
              key="s0"
              className="rs-panel"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <legend className="rs-legend">How many of you?</legend>
              <div className="rs-guests" role="radiogroup" aria-label="Number of guests">
                {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    type="button"
                    role="radio"
                    aria-checked={guests === n}
                    className={`rs-guest ${guests === n ? "active" : ""}`}
                    onClick={() => {
                      setGuests(n);
                      setErrors([]);
                    }}
                  >
                    {n}
                  </button>
                ))}
                <button
                  type="button"
                  role="radio"
                  aria-checked={guests > 8}
                  className={`rs-guest rs-guest-wide ${guests > 8 ? "active" : ""}`}
                  onClick={() => {
                    setGuests(9);
                    setErrors([]);
                  }}
                >
                  9+ — a small event
                </button>
              </div>
              <p className="rs-hint">
                For parties of nine or more, tell us the occasion in the notes —
                we&apos;ll prepare the long table.
              </p>
            </motion.fieldset>
          )}

          {/* ——— step 2 · date ——— */}
          {step === 1 && (
            <motion.fieldset
              key="s1"
              className="rs-panel"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <legend className="rs-legend">Which day?</legend>
              <input
                className="rs-date"
                type="date"
                value={date}
                min={todayIso}
                max={maxIso}
                onChange={(e) => {
                  setDate(e.target.value);
                  setTime("");
                  setErrors([]);
                }}
                aria-label="Reservation date"
              />
              <p className="rs-hint">
                We&apos;re open every day, {SITE.hours.label} — book up to two
                months ahead.
              </p>
            </motion.fieldset>
          )}

          {/* ——— step 3 · time ——— */}
          {step === 2 && (
            <motion.fieldset
              key="s2"
              className="rs-panel"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <legend className="rs-legend">Preferred time?</legend>
              {date === todayIso && times.length === 0 ? (
                <p className="rs-hint">
                  It&apos;s {now.hhmm} in Tangier and we close at{" "}
                  {SITE.hours.label.split("–")[1].trim()} — for tonight, call{" "}
                  <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a> and
                  we&apos;ll try to squeeze you in.
                </p>
              ) : (
                <div className="rs-times" role="radiogroup" aria-label="Preferred time">
                  {times.map((t) => (
                    <button
                      key={t}
                      type="button"
                      role="radio"
                      aria-checked={time === t}
                      className={`rs-time ${time === t ? "active" : ""}`}
                      onClick={() => {
                        setTime(t);
                        setErrors([]);
                      }}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              )}
              <p className="rs-hint">
                These are our opening-hours slots, not live availability — the
                counter confirms your exact table on WhatsApp within minutes.
              </p>
            </motion.fieldset>
          )}

          {/* ——— step 4 · details ——— */}
          {step === 3 && (
            <motion.fieldset
              key="s3"
              className="rs-panel"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <legend className="rs-legend">And who are we welcoming?</legend>
              <div className="form-grid">
                <label className="field">
                  <span>Your name *</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Salma"
                    autoComplete="name"
                  />
                </label>
                <label className="field">
                  <span>Phone (WhatsApp) *</span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+212 6 …"
                    autoComplete="tel"
                  />
                </label>
                <label className="field">
                  <span>Seating</span>
                  <select value={seating} onChange={(e) => setSeating(e.target.value)}>
                    {SEATING.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </label>
                <label className="field field-wide">
                  <span>Anything else?</span>
                  <textarea
                    rows={2}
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
            </motion.fieldset>
          )}
        </AnimatePresence>
      </div>

      {errors.length > 0 && (
        <ul className="rs-errors" role="alert">
          {errors.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      )}

      {/* ——— controls ——— */}
      {step < STEPS.length - 1 ? (
        <div className="rs-actions">
          {step > 0 && (
            <button type="button" className="btn btn-ghost" onClick={back}>
              Back
            </button>
          )}
          <button type="button" className="btn btn-primary" onClick={next}>
            Continue — {STEPS[step + 1]}
          </button>
        </div>
      ) : (
        <div className="rs-actions">
          <button type="button" className="btn btn-ghost" onClick={back}>
            Back
          </button>
          <button className="btn btn-primary btn-send" type="submit">
            Send request on WhatsApp
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
              <path d="M3 11.5 21 3l-4.5 18-5.3-6.2L3 11.5Zm8.2 3.3.6 3.9L15 12.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      )}

      <p className="reserve-alt rs-callalt">
        No WhatsApp? Call{" "}
        <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>
      </p>
    </form>
  );
}
