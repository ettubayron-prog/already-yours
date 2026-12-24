import { COLLEGES, type CollegeId } from "../data/colleges";
import { filterPerks, openToAllCuny, sortPerks } from "./filter";
import type { Perk } from "./types";

// Saved only in this browser. The in-memory copy keeps the site working when storage is blocked.
const memory = new Map<string, string>();
const listeners = new Set<() => void>();

export function read(key: string): string {
  const cached = memory.get(key);
  if (cached !== undefined) return cached;
  try {
    return localStorage.getItem(key) ?? "";
  } catch {
    return "";
  }
}

export function write(key: string, value: string): void {
  memory.set(key, value);
  try {
    localStorage.setItem(key, value);
  } catch {}
  listeners.forEach((f) => f());
}

export function subscribe(f: () => void): () => void {
  listeners.add(f);
  return () => void listeners.delete(f);
}

// "" = not asked yet, "all" = skipped.
export type Choice = CollegeId | "all" | "";
export const parseCollege = (raw: string): Choice =>
  raw === "all" || COLLEGES.some((c) => c.id === raw) ? (raw as Choice) : "";

export const parseClaimed = (raw: string): string[] => raw.split(",").filter(Boolean);
export const toggleClaimed = (raw: string, id: string): string => {
  const ids = parseClaimed(raw);
  return (ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]).join(",");
};

// A college page fills in the choice only for visitors who have not made one (or skipped).
export function saveCollegeIfUnset(id: CollegeId): void {
  if (!parseCollege(read("college"))) write("college", id);
}

// The open perks a student of this college can get.
export const available = (perks: Perk[], college: Choice): Perk[] =>
  filterPerks(sortPerks(perks), { text: "", category: "", college: college === "all" ? "" : college }).filter((p) => !p.closed);

export function progress(perks: Perk[], college: Choice, claimed: string[]) {
  const mine = available(perks, college);
  return { done: mine.filter((p) => claimed.includes(p.id)).length, total: mine.length };
}

// What a priced perk costs per year without a CUNY ID. 0 when it has no sourced price or is charged once.
const yearlyUsd = (p: Perk): number => (!p.valueUsd || p.period === "once" ? 0 : p.valueUsd * (p.period === "month" ? 12 : 1));
export const yearlyTotal = (perks: Perk[]): number => Math.round(perks.reduce((sum, p) => sum + yearlyUsd(p), 0));

// Dollar totals of claimed perks with a sourced value: recurring ones per year, one-time ones apart.
export function unlockedUsd(perks: Perk[], claimed: string[]) {
  let perYear = 0;
  let once = 0;
  for (const p of perks) {
    if (!claimed.includes(p.id) || !p.valueUsd) continue;
    if (p.period === "once") once += p.valueUsd;
    else perYear += yearlyUsd(p);
  }
  return { perYear: Math.round(perYear), once: Math.round(once) };
}

export function savingsText({ perYear, once }: ReturnType<typeof unlockedUsd>): string {
  const parts = [perYear && `$${perYear} a year`, once && `$${once} one-time`].filter(Boolean);
  // Always one line of text, so claiming the first perk doesn't move the page.
  return parts.length ? `${parts.join(" + ")} you don't pay` : "Tap Got it? on what you already use";
}

// What we send for a search with no results: no digits or emails, 40 characters at most.
export const cleanQuery = (q: string): string =>
  q.toLowerCase().replace(/\S*@\S*/g, "").replace(/\d+/g, "").replace(/\s+/g, " ").trim().slice(0, 40);

export function shareText(p: Perk): string {
  const school = collegeLabel(p.colleges === "all" || p.anyCuny ? "all" : p.colleges[0]);
  if (p.cost === "free" && !p.closed) return `You can get ${p.name} free as a ${school} student`;
  return `${p.name} (${p.value}) for ${school} students`;
}

// Same category, only perks this visitor can get.
export const moreLikeThis = (perks: Perk[], perk: Perk, college: Choice): Perk[] =>
  available(perks, college)
    .filter((p) => p.id !== perk.id && p.category === perk.category && (college === "all" || college === "" ? openToAllCuny(p) : true))
    .slice(0, 3);

export const collegeLabel = (college: Choice): string =>
  COLLEGES.find((c) => c.id === college)?.short ?? "CUNY";
