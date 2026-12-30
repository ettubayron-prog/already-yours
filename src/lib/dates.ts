// Every "has this date passed?" question on the site is asked in New York.
// next.config.ts reads this too, so it imports only by relative path.
import { english, type T } from "./i18n";

export const nyDay = (now: Date): string => now.toLocaleDateString("en-CA", { timeZone: "America/New_York" });

// "2026-12-19" -> "Dec 19", or "19 dic" in Spanish
export const shortDate = (iso: string, lang: "en" | "es" = "en"): string =>
  new Date(iso).toLocaleDateString(lang === "es" ? "es-US" : "en-US", { month: "short", day: "numeric", timeZone: "UTC" });

// True once the last day named is behind us. An unknown day ("") is never past.
export const isPast = (last: string | undefined, today: string): boolean => !!last && !!today && last < today;
export const isExpired = (p: { expires?: string }, today: string): boolean => isPast(p.expires, today);
export const current = <T extends { expires?: string }>(perks: T[], today: string): T[] => perks.filter((p) => !isExpired(p, today));

// A planned date is not proof that it opened: only a person removes `closed`.
export function openingLabel(date: string, today: string, onPage = false, t: T = english, lang: "en" | "es" = "en"): string {
  const due = !!today && today >= date;
  const when = t(due ? "Set to open {date}" : "Opens {date}", { date: shortDate(date, lang) });
  if (onPage) return t("{when}. Check the official page before you go.", { when });
  return due ? t("{when}. Check first.", { when }) : when;
}
