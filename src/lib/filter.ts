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
      (!text || `${p.name} ${p.blurb} ${p.summary} ${p.category}`.toLowerCase().includes(text)),
  );
}

// Hand-picked most useful All-CUNY perks, shown first.
const TOP = [
  "nyt-digital-pass",
  "fair-fares-half-price-transit",
  "linkedin-learning",
  "adobe-express",
  "cuny-campus-counseling",
  "cuny-resource-centers",
  "met-museum-pay-what-you-wish",
  "911-museum-free-cuny",
  "cuny-reconnect",
  "cuny-snap-help",
];
const rank = (p: Perk) => {
  const top = TOP.indexOf(p.id);
  return top >= 0 ? top : TOP.length + (p.colleges === "all" ? 0 : 1);
};

export const sortPerks = (perks: Perk[]): Perk[] => [...perks].sort((a, b) => rank(a) - rank(b));
