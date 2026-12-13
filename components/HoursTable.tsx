"use client";

import { useEffect, useState } from "react";
import { SITE } from "../lib/site";
import { casablancaNow, DAY_NAMES, type NowInfo } from "../lib/hours";

/**
 * Opening-hours table with a live "today" highlight and an open/closed
 * badge computed in Africa/Casablanca time — replaces the old static
 * "Monday — today" bug.
 */
export default function HoursTable({ compact = false }: { compact?: boolean }) {
  const [now, setNow] = useState<NowInfo | null>(null);

  useEffect(() => {
    setNow(casablancaNow());
    // refresh every minute so the open/closed chip never goes stale
    const t = setInterval(() => setNow(casablancaNow()), 60_000);
    return () => clearInterval(t);
  }, []);

  const isToday = (i: number) => now?.dayIdx === i;

  return (
    <div className={`hours-wrap ${compact ? "compact" : ""}`}>
      <div className="hours-status">
        <span className={`open-chip ${now?.open ? "is-open" : "is-closed"}`}>
          <i />
          {now ? (now.open ? "Open now" : "Closed now") : "Daily 09:00 – 23:00"}
        </span>
        {now && <span className="hours-clock">{now.dayName} · {now.hhmm} in Tangier</span>}
      </div>
      <table className="hours-table">
        <tbody>
          {DAY_NAMES.map((d, i) => (
            <tr key={d} className={isToday(i) ? "today" : ""}>
              <td>
                {d}
                {isToday(i) && <span className="today-chip">today</span>}
              </td>
              <td>{SITE.hours.label}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
