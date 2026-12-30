import { COLLEGES, type CollegeId } from "../data/colleges";
import { filterPerks, openToAllCuny, sortPerks } from "./filter";
import { english, type T } from "./i18n";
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

// For this visit only: a shared link shows its college without replacing the reader's saved one.
export function preview(key: string, value: string): void {
  memory.set(key, value);
  listeners.forEach((f) => f());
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

// Perks that changed their id. A test fails if a rename in vercel.json is missing here.
const RENAMED: Record<string, string> = { "microsoft-365-bmcc": "microsoft-365" };
export const parseClaimed = (raw: string): string[] => [...new Set(raw.split(",").filter(Boolean).map((id) => RENAMED[id] ?? id))];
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

export function savingsText({ perYear, once }: ReturnType<typeof unlockedUsd>, t: T = english): string {
  const parts = [perYear && t("${usd} a year", { usd: perYear }), once && t("${usd} one-time", { usd: once })].filter(Boolean);
  // Always one line of text, so claiming the first perk doesn't move the page.
  return parts.length ? t("{amounts} you don't pay", { amounts: parts.join(" + ") }) : t("Tap Got it? on what you already use");
}

// The message has to make sense to a friend who has never seen the site.
export function shareText(p: Perk, t: T = english): string {
  const one = p.colleges !== "all" && !p.anyCuny ? (p.colleges.length === 1 ? p.colleges[0] : null) : "all";
  const name = t(p.name);
  const value = t(p.value);
  const school = collegeLabel(one ?? "all");
  if (p.closed) return t("{name} is closed right now (for {school} students)", { name, school });
  if (!one) return t("{name}: {value}, at some CUNY colleges", { name, value });
  if (p.cost === "grant")
    return p.value === "Grant"
      ? t("{name}: money {school} students can apply for", { name, school })
      : t("{name} ({value}): money {school} students can apply for", { name, value, school });
  const text = p.cost === "free" ? t("You can get {name} free as a {school} student", { name, school }) : t("{name} ({value}) for {school} students", { name, value, school });
  // A condition that only repeats the college adds nothing.
  return p.tag && !p.tag.includes(school) && p.tag !== "Any CUNY student" ? `${text} (${t(p.tag)})` : text;
}

// Same category, only perks this visitor can get.
export const moreLikeThis = (perks: Perk[], perk: Perk, college: Choice): Perk[] =>
  available(perks, college)
    .filter((p) => p.id !== perk.id && p.category === perk.category && (college === "all" || college === "" ? openToAllCuny(p) : true))
    .slice(0, 3);

export const collegeLabel = (college: Choice): string =>
  COLLEGES.find((c) => c.id === college)?.short ?? "CUNY";

// Is this line of a one-per-college list ("Hostos: ...") about the visitor's college?
export const aboutCollege = (line: string, college: Choice): boolean =>
  !!college && college !== "all" && [":", " ("].some((end) => line.startsWith(collegeLabel(college) + end));
