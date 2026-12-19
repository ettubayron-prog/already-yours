import { describe, expect, it } from "vitest";
import { filterPerks, sortPerks } from "./filter";
import type { Perk } from "./types";

const base = { howToClaim: ["x"], blurb: "x", sourceUrl: "https://example.com", lastVerified: "2026-12-18" };
const all: Perk = { ...base, id: "adobe", name: "Adobe Creative Cloud", category: "Software", colleges: "all", summary: "Free design apps." };
const bm: Perk = { ...base, id: "metro", name: "Transit discount", category: "Transit", colleges: ["bmcc"], summary: "Cheaper rides." };
const ba: Perk = { ...base, id: "gym", name: "Campus gym", category: "Health", colleges: ["baruch"], summary: "Free membership." };
const perks = [all, bm, ba];
const q = (o: Partial<Parameters<typeof filterPerks>[1]> = {}) => ({ text: "", category: "" as const, college: "" as const, ...o });

describe("filterPerks", () => {
  it("empty query returns everything", () => expect(filterPerks(perks, q())).toEqual(perks));
  it("matches name, summary and category, case-insensitive", () => {
    expect(filterPerks(perks, q({ text: "ADOBE" }))).toEqual([all]);
    expect(filterPerks(perks, q({ text: "CHEAPER" }))).toEqual([bm]);
    expect(filterPerks(perks, q({ text: "health" }))).toEqual([ba]);
  });
  it("trims whitespace", () => expect(filterPerks(perks, q({ text: "  adobe  " }))).toEqual([all]));
  it("regex characters are literal", () => {
    for (const text of ["(", "*", "["]) expect(filterPerks(perks, q({ text }))).toEqual([]);
  });
  it('college filter keeps "all" perks and perks listing that college', () =>
    expect(filterPerks(perks, q({ college: "bmcc" }))).toEqual([all, bm]));
  it("category filter", () => expect(filterPerks(perks, q({ category: "Health" }))).toEqual([ba]));
  it("category plus college plus text combine with AND", () => {
    expect(filterPerks(perks, q({ category: "Transit", college: "bmcc", text: "rides" }))).toEqual([bm]);
    expect(filterPerks(perks, q({ category: "Transit", college: "baruch" }))).toEqual([]);
    expect(filterPerks(perks, q({ category: "Software", college: "bmcc", text: "nope" }))).toEqual([]);
  });
});

describe("sortPerks", () => {
  it("puts top picks first, then other All-CUNY, then college-only", () =>
    expect(sortPerks([bm, all, { ...all, id: "nyt-digital-pass" }]).map((p) => p.id)).toEqual(["nyt-digital-pass", "adobe", "metro"]));
});
