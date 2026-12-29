// Every "has this date passed?" question on the site is asked in New York. No imports: next.config.ts reads this too.
export const nyDay = (now: Date): string => now.toLocaleDateString("en-CA", { timeZone: "America/New_York" });

// "2026-12-19" -> "Dec 19"
export const shortDate = (iso: string): string =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

// True once the last day named is behind us. An unknown day ("") is never past.
export const isPast = (last: string | undefined, today: string): boolean => !!last && !!today && last < today;
export const isExpired = (p: { expires?: string }, today: string): boolean => isPast(p.expires, today);
export const current = <T extends { expires?: string }>(perks: T[], today: string): T[] => perks.filter((p) => !isExpired(p, today));

// A planned date is not proof that it opened: only a person removes `closed`.
export function openingLabel(date: string, today: string, onPage = false): string {
  const due = !!today && today >= date;
  const when = `${due ? "Set to open" : "Opens"} ${shortDate(date)}`;
  if (onPage) return `${when}. Check the official page before you go.`;
  return due ? `${when}. Check first.` : when;
}
