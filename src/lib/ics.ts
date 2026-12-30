import { english, type T } from "./i18n";
import type { Perk } from "./types";

const esc = (s: string) => s.replace(/[\\;,]/g, "\\$&").replace(/\n/g, "\\n");
const day = (iso: string, plus = 0) => new Date(Date.parse(iso) + plus * 86_400_000).toISOString().slice(0, 10).replaceAll("-", "");

// A date the source states: the event says what happens that day.
export const deadlineIcs = (d: { id: string; date: string; label: string }, url: string): string =>
  event(`deadline-${d.id}-${d.date}`, "2026-12-28", d.date, d.label, url);

const event = (uid: string, stamp: string, date: string, summary: string, description: string): string =>
  [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Already Yours//EN",
    "BEGIN:VEVENT",
    `UID:${uid}@cuny-perks`,
    `DTSTAMP:${day(stamp)}T000000Z`,
    `DTSTART;VALUE=DATE:${day(date)}`,
    `DTEND;VALUE=DATE:${day(date, 1)}`,
    `SUMMARY:${esc(summary)}`,
    `DESCRIPTION:${esc(description)}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");

// All-day calendar event. The source names no exact opening day, so it says "check", not "opens".
export function reminderIcs(p: Perk & { remind: string }, url: string, t: T = english): string {
  return event(`${p.id}-${p.remind}`, p.lastVerified, p.remind, t("Check if applications opened: {name}", { name: t(p.name) }), `${t(p.howToClaim[0])}. ${url}`);
}
