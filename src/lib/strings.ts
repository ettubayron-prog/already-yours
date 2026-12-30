// What needs a Spanish version. Used by the test that fails when one is missing.
import type { Deadline } from "../data/deadlines";
import { NEEDS } from "./needs";
import { CATEGORIES, type Perk } from "./types";

// Labels that reach t() through a variable, so reading the code cannot find them.
const EXTRA = ["Free", "Paid", "Grant", "Discount", "Results", "Get mine", "Hours and official page", "Suggest a perk", "Report a problem", "All colleges", "Skip", "CUNY students"];

export function perkStrings(p: Perk): string[] {
  const one = [p.name, p.value, p.price, p.blurb, p.tag, p.summary, p.hours, p.winterNote];
  const many = [p.eligibility, p.howToClaim, p.gets, p.keep, p.ends, ...Object.values(p.atCollege ?? {})];
  return [...one, ...many.flatMap((list) => list ?? [])].filter((s): s is string => !!s);
}

// The literal in t("...") or t(x ? "..." : "..."), read from the source code.
export function codeStrings(source: string): string[] {
  const calls = source.match(/\bt\((?:[^()"]|"(?:[^"\\]|\\.)*"|\([^()]*\))*/g) ?? [];
  return calls.flatMap((call) => {
    // Only the text argument: stop at the ", {" of the variables, but not at one inside a sentence.
    const first = call.slice(2).match(/^(?:"(?:[^"\\]|\\.)*"|,(?!\s*\{)|[^",])*/)![0];
    return [...first.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((m) => JSON.parse(`"${m[1].replace(/\\'/g, "'")}"`) as string);
  });
}

export const displayStrings = (perks: Perk[], deadlines: Deadline[], sources: string[]): string[] => [
  ...new Set([...sources.flatMap(codeStrings), ...EXTRA, ...CATEGORIES, ...NEEDS.map((n) => n.label), ...deadlines.map((d) => d.label), ...perks.flatMap(perkStrings)]),
];
