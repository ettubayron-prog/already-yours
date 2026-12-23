import { COLLEGES } from "../data/colleges";
import { CATEGORIES, type Category, type CollegeId, type Perk } from "./types";

// Spaces and hyphens don't count ("metro card" = "metrocard"), but a match can't start mid-word.
const split = (s: string) => s.toLowerCase().split(/[\s-]+/).filter(Boolean);
function matchesText(p: Perk, words: string[]): boolean {
  const schools = p.colleges === "all" ? [] : COLLEGES.filter((c) => p.colleges.includes(c.id)).flatMap((c) => [c.name, c.short]);
  const tokens = split([p.name, p.blurb, p.summary, p.category, p.keywords ?? "", ...schools, openToAllCuny(p) ? "cuny" : ""].join(" "));
  return words.every((w) => tokens.some((t, i) => t.includes(w) || tokens.slice(i).join("").startsWith(w)));
}

export function filterPerks(
  perks: Perk[],
  q: { text: string; category: Category | ""; college: CollegeId | "" },
): Perk[] {
  const { college } = q;
  const mine = (p: Perk) => !!college && p.colleges !== "all" && p.colleges.includes(college);
  const replaced = new Set(perks.filter(mine).map((p) => p.replaces));
  const words = split(q.text);
  // With a college picked: its own perks, then the ones for all of CUNY, then other campuses.
  const group = (p: Perk) => (p.colleges === "all" || (p.anyCuny && p.colleges.length > 1) ? 1 : mine(p) ? 0 : 2);
  const shown = perks.filter(
    (p) =>
      (!q.category || p.category === q.category) &&
      (!college || p.colleges === "all" || p.anyCuny || mine(p)) &&
      !replaced.has(p.id) &&
      matchesText(p, words),
  );
  // Stable sort, so the incoming order holds inside each group.
  return college ? shown.sort((a, b) => group(a) - group(b)) : shown;
}

export const openToAllCuny = (p: Perk): boolean => p.colleges === "all" || !!p.anyCuny;

// Perks any CUNY student can use first (limited ones after them), then campus perks; then category order and name.
const rank = (p: Perk) => (!openToAllCuny(p) ? 2 : p.limited ? 1 : 0);
export const sortPerks = (perks: Perk[]): Perk[] =>
  [...perks].sort((a, b) => rank(a) - rank(b) || CATEGORIES.indexOf(a.category) - CATEGORIES.indexOf(b.category) || a.name.localeCompare(b.name, "en"));

// The list launched with everything added on this day, so none of that counts as new.
const LAUNCH = "2026-12-18";
export const isNew = (p: Perk, today: string): boolean => {
  const days = (Date.parse(today) - Date.parse(p.addedOn)) / 86_400_000;
  return p.addedOn > LAUNCH && days >= 0 && days <= 30;
};

// "2026-12-19" -> "Dec 19"
export const shortDate = (iso: string): string =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

export const lastChecked = (perks: Perk[]): string => perks.map((p) => p.lastVerified).sort().at(-1) ?? "";
