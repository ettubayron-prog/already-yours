import { COLLEGES } from "../data/colleges";
import { noAccents, SPANISH } from "./spanish";
import { CATEGORIES, type Category, type CollegeId, type Perk } from "./types";

// A match starts at the start of a word. Spaces and hyphens don't count ("metro card" = "metrocard").
const split = (s: string) => s.toLowerCase().split(/[\s-]+/).filter(Boolean);
const FILLER = new Set(["for", "at", "in", "the", "a", "and", "of", "to", "my", "i", "need", "near", "me"]);
const queryWords = (text: string) => {
  const words = split(text);
  const rest = words.filter((w) => !FILLER.has(w));
  return rest.length ? rest : words;
};
// shortcut: English suffix rules only, enough for perk words; use a real stemmer if search misses plurals.
const singular = (w: string) => (w.length > 3 ? w.replace(/ies$/, "y").replace(/(ch|sh|x|ss)es$/, "$1").replace(/([^s])s$/, "$1") : w);
// Common names like "BC": whole words only, or they would match inside other words.
const ALIASES = new Map<string, string>(COLLEGES.flatMap((c) => ("aliases" in c ? c.aliases.map((a) => [a.toLowerCase(), c.id] as const) : [])));
const inTokens = (tokens: string[], w: string) => tokens.some((_, i) => tokens.slice(i).join("").startsWith(w));

function matchesText(p: Perk, words: string[]): boolean {
  const schools = p.colleges === "all" ? [] : COLLEGES.filter((c) => p.colleges.includes(c.id)).flatMap((c) => [c.name, c.short]);
  const tokens = split([p.name, p.blurb, p.summary, p.category, p.keywords ?? "", ...schools, openToAllCuny(p) ? "cuny" : "", p.category === "Food" ? "eat" : ""].join(" "));
  const singulars = tokens.map(singular);
  const has = (w: string) => {
    const plain = noAccents(w);
    const spanish = SPANISH.get(plain) ?? SPANISH.get(singular(plain));
    if (spanish) return spanish(p);
    const alias = ALIASES.get(w);
    if (alias) return tokens.includes(w) || (p.colleges !== "all" && (p.colleges as string[]).includes(alias));
    return inTokens(tokens, w) || inTokens(singulars, singular(w));
  };
  // Every query word must match, alone or joined to its neighbours ("metro card" finds "metrocard").
  const covers = (rest: string[]): boolean => !rest.length || rest.some((_, i) => has(rest.slice(0, i + 1).join("")) && covers(rest.slice(i + 1)));
  return covers(words);
}

export function filterPerks(
  perks: Perk[],
  q: { text: string; category: Category | ""; college: CollegeId | "" },
): Perk[] {
  const { college } = q;
  const mine = (p: Perk) => !!college && p.colleges !== "all" && p.colleges.includes(college);
  const replaced = new Set(perks.filter(mine).map((p) => p.replaces));
  const words = queryWords(q.text);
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

// The oldest date, so "checked since" is true for every perk.
export const checkedSince = (perks: Perk[]): string => perks.map((p) => p.lastVerified).sort()[0] ?? "";
