import { CATEGORIES, type Category, type CollegeId, type Perk } from "./types";

export function filterPerks(
  perks: Perk[],
  q: { text: string; category: Category | ""; college: CollegeId | "" },
): Perk[] {
  const { college } = q;
  const mine = (p: Perk) => !!college && p.colleges !== "all" && p.colleges.includes(college);
  const replaced = new Set(perks.filter(mine).map((p) => p.replaces));
  const text = q.text.trim().toLowerCase();
  return perks.filter(
    (p) =>
      (!q.category || p.category === q.category) &&
      (!college || p.colleges === "all" || p.anyCuny || mine(p)) &&
      !replaced.has(p.id) &&
      (!text || `${p.name} ${p.blurb} ${p.summary} ${p.category}`.toLowerCase().includes(text)),
  );
}

// Category order from CATEGORIES, then alphabetical by name.
export const sortPerks = (perks: Perk[]): Perk[] =>
  [...perks].sort((a, b) => CATEGORIES.indexOf(a.category) - CATEGORIES.indexOf(b.category) || a.name.localeCompare(b.name, "en"));

export const lastChecked = (perks: Perk[]): string => perks.map((p) => p.lastVerified).sort().at(-1) ?? "";
