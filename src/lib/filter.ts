import type { Category, CollegeId, Perk } from "./types";

export function filterPerks(
  perks: Perk[],
  q: { text: string; category: Category | ""; college: CollegeId | "" },
): Perk[] {
  const text = q.text.trim().toLowerCase();
  return perks.filter(
    (p) =>
      (!q.category || p.category === q.category) &&
      (!q.college || p.colleges === "all" || p.colleges.includes(q.college)) &&
      (!text || `${p.name} ${p.summary} ${p.category}`.toLowerCase().includes(text)),
  );
}
