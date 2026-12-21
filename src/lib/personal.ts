import { COLLEGES, type CollegeId } from "../data/colleges";
import { filterPerks } from "./filter";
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

// The open perks a student of this college can get.
export const available = (perks: Perk[], college: Choice): Perk[] =>
  filterPerks(perks, { text: "", category: "", college: college === "all" ? "" : college }).filter((p) => !p.closed);

export function progress(perks: Perk[], college: Choice, claimed: string[]) {
  const mine = available(perks, college);
  return { done: mine.filter((p) => claimed.includes(p.id)).length, total: mine.length };
}

export const collegeLabel = (college: Choice): string =>
  COLLEGES.find((c) => c.id === college)?.short ?? "CUNY";
