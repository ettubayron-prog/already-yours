import { nyDay, shortDate } from "./dates";

// Winter break 2026-27. Closures: CUNY employee holiday calendar, September 2026 - August 2027.
const CLOSED = ["2026-12-31", "2027-01-01", "2027-01-18"];

// Only the closures still to come are named.
export function winterNotice(today: string): string {
  const left = CLOSED.filter((d) => d >= today).map(shortDate);
  const days = left.length > 1 ? `${left.slice(0, -1).join(", ")} and ${left.at(-1)}` : left[0];
  return `Winter break: hours may change.${days ? ` Colleges are closed ${days}.` : ""} Call before you go.`;
}

// True through the last day the source names.
export const stillFree = (until: string, now: Date): boolean => nyDay(now) <= until;
// Through Jan 28 in New York, then it goes away without a deploy.
export const showWinter = (now: Date): boolean => nyDay(now) <= "2027-01-28";
