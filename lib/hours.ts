/**
 * Dynamic opening hours — the "today" highlight and the open/closed badge
 * are computed live, in the café's timezone (Africa/Casablanca), so the
 * hours section never lies about which day it is.
 */
import { SITE } from "./site";

export type NowInfo = {
  /** 0 = Monday … 6 = Sunday (matching the DAYS table order) */
  dayIdx: number;
  dayName: string;
  hhmm: string;
  minutes: number; // minutes since midnight, Casablanca
  open: boolean;
};

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export function casablancaNow(): NowInfo {
  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Casablanca",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const parts = Object.fromEntries(
    fmt.formatToParts(new Date()).map((p) => [p.type, p.value])
  );
  const shortToIdx: Record<string, number> = {
    Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6,
  };
  const dayIdx = shortToIdx[parts.weekday as string] ?? 0;
  const h = parseInt(parts.hour === "24" ? "0" : parts.hour, 10);
  const m = parseInt(parts.minute, 10);
  const minutes = h * 60 + m;
  const open = minutes >= SITE.hours.open * 60 && minutes < SITE.hours.close * 60;
  return {
    dayIdx,
    dayName: DAYS[dayIdx],
    hhmm: `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`,
    minutes,
    open,
  };
}

export const DAY_NAMES = DAYS;
