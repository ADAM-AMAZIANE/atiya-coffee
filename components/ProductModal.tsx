"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BADGE_LABEL, type MenuItem } from "../lib/menu";
import { img, waLink } from "../lib/site";

/**
 * Product detail modal — the "click a product" experience: a large photo,
 * the full description, serving style (hot / iced), flavour choices where
 * the counter offers them, paid extras (Lotus / Nutella / Pistachio),
 * diet + allergen info, the indicative price and an "order on WhatsApp"
 * handoff that composes the whole selection into a ready-made message.
 */
export default function ProductModal({
  item,
  onClose,
}: {
  item: MenuItem | null;
  onClose: () => void;
}) {
  const [temp, setTemp] = useState<string | null>(null);
  const [flavor, setFlavor] = useState<string | null>(null);
  const [extras, setExtras] = useState<string[]>([]);
  const [qty, setQty] = useState(1);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Reset choices each time a new product opens; lock page scroll.
  useEffect(() => {
    if (!item) return;
    setTemp(item.temps?.[0] ?? null);
    setFlavor(item.flavors?.[0] ?? null);
    setExtras([]);
    setQty(1);
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [item, onClose]);

  const chosenExtras = useMemo(
    () => (item?.extras ?? []).filter((e) => extras.includes(e.name)),
    [item, extras]
  );
  const extrasSum = chosenExtras.reduce((s, e) => s + e.price, 0);
  const unitPrice = (item?.price ?? 0) + extrasSum;

  const toggleExtra = (name: string) =>
    setExtras((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
    );

  const message = useMemo(() => {
    if (!item) return "";
    const bits = [`${qty} × ${item.name}`];
    if (temp && item.temps && item.temps.length > 1) bits.push(temp);
    if (flavor && item.flavors && item.flavors.length > 1) bits.push(`${flavor} flavour`);
    if (chosenExtras.length) bits.push(`with ${chosenExtras.map((e) => e.name).join(" + ")}`);
    const lines = [
      "Hello Atiya! I'd like to order:",
      "",
      `${bits.join(" · ")} — ${unitPrice * qty} MAD`,
      "",
      "Is it available today? (Prices indicative — the counter confirms.)",
    ];
    return lines.join("\n");
  }, [item, temp, flavor, chosenExtras, qty, unitPrice]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="pmodal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
        >
          <motion.div
            className="pmodal"
            role="dialog"
            aria-modal="true"
            aria-label={`${item.name} — details`}
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeRef}
              className="pmodal-close"
              onClick={onClose}
              aria-label="Close product details"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
                <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>

            <div className="pmodal-fig">
              {item.img && (
                <img src={img(item.img)} alt={`${item.name} at Atiya Coffee`} loading="lazy" decoding="async" />
              )}
              {item.badges?.map((b) => (
                <span key={b} className={`badge badge-${b}`}>{BADGE_LABEL[b]}</span>
              ))}
            </div>

            <div className="pmodal-body">
              <div className="menu-card-row">
                <h3>{item.name}</h3>
                <span className="price">
                  {unitPrice * qty} <small>MAD</small>
                </span>
              </div>
              <p className="pmodal-desc">{item.desc}</p>

              {(item.diet?.length || item.allergens?.length) && (
                <div className="pmodal-know">
                  {item.diet?.length ? (
                    <div className="pmodal-diet">
                      {item.diet.map((d) => (
                        <span key={d} className={`diet-pill diet-${d}`}>
                          {d === "vegan" ? "Vegan" : "Vegetarian"}
                        </span>
                      ))}
                    </div>
                  ) : null}
                  {item.allergens?.length ? (
                    <p className="pmodal-allerg">
                      Contains: {item.allergens.join(", ")}
                    </p>
                  ) : null}
                  <p className="pmodal-allerg-note">
                    Full ingredient &amp; allergen list at the counter — we
                    take it seriously.
                  </p>
                </div>
              )}

              {item.temps && item.temps.length > 1 && (
                <div className="pmodal-opt">
                  <span className="pmodal-opt-label">Served</span>
                  <div className="pmodal-chips" role="radiogroup" aria-label="Serving style">
                    {item.temps.map((t) => (
                      <button
                        key={t}
                        role="radio"
                        aria-checked={temp === t}
                        className={`chip ${temp === t ? "active" : ""}`}
                        onClick={() => setTemp(t)}
                      >
                        {t === "hot" ? "Hot" : "Iced"}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {item.flavors && item.flavors.length > 1 && (
                <div className="pmodal-opt">
                  <span className="pmodal-opt-label">Flavour</span>
                  <div className="pmodal-chips" role="radiogroup" aria-label="Flavour">
                    {item.flavors.map((f) => (
                      <button
                        key={f}
                        role="radio"
                        aria-checked={flavor === f}
                        className={`chip ${flavor === f ? "active" : ""}`}
                        onClick={() => setFlavor(f)}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {item.extras && item.extras.length > 0 && (
                <div className="pmodal-opt">
                  <span className="pmodal-opt-label">Make it special</span>
                  <div className="pmodal-chips" role="group" aria-label="Optional extras">
                    {item.extras.map((e) => (
                      <button
                        key={e.name}
                        aria-pressed={extras.includes(e.name)}
                        className={`chip chip-extra ${extras.includes(e.name) ? "active" : ""}`}
                        onClick={() => toggleExtra(e.name)}
                      >
                        {e.name} +{e.price}
                      </button>
                    ))}
                  </div>
                  {chosenExtras.length > 0 && (
                    <p className="pmodal-extra-sum" aria-live="polite">
                      Extras: +{extrasSum} MAD per drink
                    </p>
                  )}
                </div>
              )}

              <div className="pmodal-opt">
                <span className="pmodal-opt-label">Quantity</span>
                <div className="pmodal-qty">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="One less" disabled={qty <= 1}>
                    −
                  </button>
                  <span aria-live="polite">{qty}</span>
                  <button onClick={() => setQty(Math.min(9, qty + 1))} aria-label="One more" disabled={qty >= 9}>
                    +
                  </button>
                </div>
              </div>

              <a
                className="btn btn-primary pmodal-order"
                href={waLink(message)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Order on WhatsApp
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
                  <path d="M3 11.5 21 3l-4.5 18-5.3-6.2L3 11.5Zm8.2 3.3.6 3.9L15 12.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                </svg>
              </a>
              <p className="pmodal-note">
                Your order opens as a ready-made WhatsApp message — the counter
                confirms availability and the final price.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
