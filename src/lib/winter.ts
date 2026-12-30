import { nyDay, shortDate } from "./dates";
import { english, type T } from "./i18n";

// Winter break 2026-27. Closures: CUNY employee holiday calendar, September 2026 - August 2027.
const CLOSED = ["2026-12-31", "2027-01-01", "2027-01-18"];

// Only the closures still to come are named.
export function winterNotice(today: string, t: T = english, lang: "en" | "es" = "en"): string {
  const left = CLOSED.filter((d) => d >= today).map((d) => shortDate(d, lang));
  const days = left.length > 1 ? t("{list} and {last}", { list: left.slice(0, -1).join(", "), last: left.at(-1)! }) : left[0];
  return [t("Winter break: hours may change."), days && t("Colleges are closed {days}.", { days }), t("Call before you go.")].filter(Boolean).join(" ");
}

// True through the last day the source names.
export const stillFree = (until: string, now: Date): boolean => nyDay(now) <= until;
// Through Jan 28 in New York, then it goes away without a deploy.
export const showWinter = (now: Date): boolean => nyDay(now) <= "2027-01-28";
