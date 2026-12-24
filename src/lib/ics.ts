import type { Perk } from "./types";

const esc = (s: string) => s.replace(/[\\;,]/g, "\\$&").replace(/\n/g, "\\n");
const day = (iso: string, plus = 0) => new Date(Date.parse(iso) + plus * 86_400_000).toISOString().slice(0, 10).replaceAll("-", "");

// All-day calendar event. The source names no exact opening day, so it says "check", not "opens".
export function reminderIcs(p: Perk & { remind: string }, url: string): string {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Already Yours//EN",
    "BEGIN:VEVENT",
    `UID:${p.id}-${p.remind}@cuny-perks`,
    `DTSTAMP:${day(p.lastVerified)}T000000Z`,
    `DTSTART;VALUE=DATE:${day(p.remind)}`,
    `DTEND;VALUE=DATE:${day(p.remind, 1)}`,
    `SUMMARY:${esc(`Check if applications opened: ${p.name}`)}`,
    `DESCRIPTION:${esc(`${p.howToClaim[0]}. ${url}`)}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}
