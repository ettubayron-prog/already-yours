import { describe, expect, it } from "vitest";
import { COLLEGES } from "../data/colleges";
import { PERKS } from "../data/perks";
import { filterPerks, isNew, checkedSince, shortDate, sortPerks } from "./filter";
import { NEEDS } from "./needs";
import { SPANISH } from "./spanish";
import type { Perk } from "./types";

const base = { howToClaim: ["x"], blurb: "x", cost: "free" as const, value: "Free", emoji: "x", sourceUrl: "https://example.com", lastVerified: "2026-12-18", addedOn: "2026-12-18" };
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
    expect(filterPerks(perks, q({ college: "bmcc" }))).toEqual([bm, all]));
  it("category filter", () => expect(filterPerks(perks, q({ category: "Health" }))).toEqual([ba]));
  it("category plus college plus text combine with AND", () => {
    expect(filterPerks(perks, q({ category: "Transit", college: "bmcc", text: "rides" }))).toEqual([bm]);
    expect(filterPerks(perks, q({ category: "Transit", college: "baruch" }))).toEqual([]);
    expect(filterPerks(perks, q({ category: "Software", college: "bmcc", text: "nope" }))).toEqual([]);
  });
});

describe("BMCC selected (real data)", () => {
  const ids = filterPerks(PERKS, q({ college: "bmcc" })).map((p) => p.id);
  it("includes other-campus perks open to any CUNY student", () => {
    for (const id of [
      "baruch-bearcat-food-pantry",
      "ccny-bennys-food-pantry",
      "city-tech-nest-food-pantry",
      "york-hungry-for-knowledge-pantry",
      "brooklyn-college-food-pantry",
      "hostos-financial-empowerment-center",
    ])
      expect(ids).toContain(id);
  });
  it("lists BMCC's own perks, then all-CUNY, then other campuses", () => {
    expect(ids.slice(0, 5).sort()).toEqual(["bmcc-counseling", "bmcc-lunch-discounts", "bmcc-panther-pantry", "bmcc-student-laptop-loaner", "bmcc-supplemental-instruction"]);
    expect(ids.indexOf("cuny-resource-centers")).toBeLessThan(ids.indexOf("baruch-bearcat-food-pantry"));
    expect(ids.indexOf("microsoft-365")).toBeLessThan(ids.indexOf("baruch-bearcat-food-pantry"));
  });
  it("excludes perks restricted to another college", () => expect(ids).not.toContain("lehman-food-bank"));
  it("shows one counseling entry: BMCC's", () => {
    expect(ids).toContain("bmcc-counseling");
    expect(ids).not.toContain("cuny-campus-counseling");
  });
  it("keeps general counseling for a college with no entry of its own", () =>
    expect(filterPerks(PERKS, q({ college: "lehman" })).map((p) => p.id)).toContain("cuny-campus-counseling"));
});

describe("sortPerks and checkedSince", () => {
  it("puts perks open to all CUNY students before college-specific ones", () => {
    const pantry: Perk = { ...ba, id: "pantry", name: "Pantry", category: "Laptops", anyCuny: true };
    expect(sortPerks([bm, ba, pantry, all]).map((p) => p.id)).toEqual(["adobe", "pantry", "gym", "metro"]);
  });
  it("puts limited perks after the ones anyone can use, still before campus perks", () => {
    const adults: Perk = { ...all, id: "adults", name: "A first by name", limited: true };
    expect(sortPerks([bm, adults, all]).map((p) => p.id)).toEqual(["adobe", "adults", "metro"]);
  });
  it("marks a perk new for 30 days, never the launch batch", () => {
    const added = { ...all, addedOn: "2026-12-20" };
    expect(isNew(added, "2027-01-19")).toBe(true);
    expect(isNew(added, "2027-01-20")).toBe(false);
    expect(isNew(all, "2026-12-19")).toBe(false);
  });
  it("formats dates as Dec 19 without a timezone shift", () => expect(shortDate("2026-12-19")).toBe("Dec 19"));
  it("returns the oldest verified date", () =>
    expect(checkedSince([{ ...all, lastVerified: "2027-01-02" }, bm])).toBe("2026-12-18"));
});

describe("keyword search (real data)", () => {
  const find = (text: string) => filterPerks(PERKS, q({ text })).map((p) => p.id);
  it.each([
    ["metrocard", "fair-fares-half-price-transit"],
    ["omny", "fair-fares-half-price-transit"],
    ["excel", "microsoft-365"],
    ["office", "microsoft-365"],
    ["hungry", "brooklyn-college-food-pantry"],
    ["groceries", "lehman-food-bank"],
    ["tablet", "bmcc-student-laptop-loaner"],
    ["things to do", "intrepid-free-cuny"],
    ["date", "frick-free-tickets-cuny"],
  ])("%s finds %s", (text, id) => expect(find(text)).toContain(id));
});

describe("multi-word search (real data)", () => {
  const find = (text: string) => filterPerks(PERKS, q({ text })).map((p) => p.id);
  it.each([
    ["bmcc laptop", "bmcc-student-laptop-loaner"],
    ["laptop BMCC", "bmcc-student-laptop-loaner"],
    ["baruch food", "baruch-bearcat-food-pantry"],
    ["pantry baruch", "baruch-bearcat-food-pantry"],
    ["metro card", "fair-fares-half-price-transit"],
    ["metro-card", "fair-fares-half-price-transit"],
    ["citytech pantry", "city-tech-nest-food-pantry"],
    ["borough of manhattan laptop", "bmcc-student-laptop-loaner"],
    ["cuny microsoft", "microsoft-365"],
  ])("%s finds %s", (text, id) => expect(find(text)).toContain(id));
  it("needs every word", () => {
    expect(find("bmcc laptop")).not.toContain("baruch-bearcat-food-pantry");
    expect(find("baruch food")).not.toContain("lehman-food-bank");
  });
  it("does not match letters that only meet across two words", () => {
    const magic: Perk = { ...all, id: "m", name: "Magic atlas", summary: "x" };
    expect(filterPerks([magic], q({ text: "cat" }))).toEqual([]);
  });
});

describe("plurals, filler words and aliases (real data)", () => {
  const find = (text: string) => filterPerks(PERKS, q({ text })).map((p) => p.id);
  it("finds singular text from a plural query", () => {
    expect(find("laptops")).toEqual(expect.arrayContaining(["bmcc-student-laptop-loaner", "city-tech-device-loan"]));
    const pantries = PERKS.filter((p) => /pantry|food-bank/.test(p.id)).map((p) => p.id);
    expect(find("food pantries")).toEqual(expect.arrayContaining(pantries));
  });
  it("finds plural text from a singular query", () => {
    const shelf: Perk = { ...all, id: "s", name: "Pantries and classes", summary: "x" };
    for (const text of ["pantry", "class"]) expect(filterPerks([shelf], q({ text }))).toEqual([shelf]);
  });
  it("ignores filler words", () => {
    expect(find("a laptop for my bmcc")).toEqual(find("laptop bmcc"));
    expect(find("the pantry at baruch")).toEqual(find("pantry baruch"));
  });
  it("keeps filler words when there is nothing else", () => {
    expect(find("the").length).toBeLessThan(PERKS.length);
    expect(filterPerks([{ ...all, name: "Zed", summary: "x" }], q({ text: "to" }))).toEqual([]);
  });
  it.each([
    ["ccny", "ccny-bennys-food-pantry"],
    ["BC pantry", "brooklyn-college-food-pantry"],
    ["qc", "queens-college-counseling"],
    ["kbcc", "kingsborough-counseling"],
    ["qcc", "queensborough-lucille-bova-food-pantry"],
    ["mec", "medgar-evers-petrie-emergency-fund"],
  ])("alias %s finds %s", (text, id) => expect(find(text)).toContain(id));
  it("matches aliases as whole words only", () => {
    const words: Perk = { ...all, id: "w", name: "Mechanics abcd", summary: "x" };
    for (const text of ["mec", "bc"]) expect(filterPerks([words], q({ text }))).toEqual([]);
    expect(COLLEGES.find((c) => c.id === "laguardia")).toMatchObject({ aliases: ["LAGCC"] });
  });
});

describe("campus perks checked Dec 23", () => {
  it.each([
    ["bmcc", "bmcc-panther-pantry"],
    ["john-jay", "john-jay-food-pantry"],
    ["john-jay", "john-jay-emergency-grant"],
    ["laguardia", "laguardia-food-pantry"],
    ["laguardia", "laguardia-laptop-loan"],
    ["bronx", "bcc-hope-market"],
    ["bronx", "bcc-device-loan"],
    ["bronx", "bcc-petrie-emergency-grant"],
    ["guttman", "guttman-grizzly-pantry"],
    ["guttman", "guttman-emergency-grant"],
  ] as const)("%s lists %s", (college, id) => expect(filterPerks(PERKS, q({ college })).map((p) => p.id)).toContain(id));
});

describe("v2 data", () => {
  const find = (text: string) => filterPerks(PERKS, q({ text })).map((p) => p.id);
  const get = (id: string) => PERKS.find((p) => p.id === id)!;
  it.each([
    ["mta", "fair-fares-half-price-transit"],
    ["tutoring", "bmcc-supplemental-instruction"],
    ["i need food", "bmcc-panther-pantry"],
    ["food near me", "bmcc-panther-pantry"],
  ])("%s finds %s", (text, id) => expect(find(text)).toContain(id));
  it("opens the Guttman pantry to any CUNY student", () =>
    expect(get("guttman-grizzly-pantry")).toMatchObject({ anyCuny: true, tag: "Any CUNY student" }));
  it("says At, not only, where the page states no restriction", () => {
    for (const id of ["bmcc-panther-pantry", "laguardia-food-pantry", "bcc-hope-market"]) expect(get(id).tag).toMatch(/^At /);
  });
  it("has the Market room and the grant limit", () => {
    expect(get("bcc-hope-market").howToClaim.join(" ")).toContain("Nichols Hall, Room 103");
    expect(get("bcc-petrie-emergency-grant").eligibility!.join(" ")).toContain("only once");
  });
  it.each(["laguardia-clothing-boutique", "laguardia-basic-needs-grant", "guttman-hot-meals", "wsj-academic-pass",
    "bmcc-lunch-discounts", "hunter-laptop-loan", "csi-emergency-grant", "csi-health-center"])("lists %s", (id) => expect(get(id)).toBeDefined());
});

describe("word-start search (real data)", () => {
  const find = (text: string) => filterPerks(sortPerks(PERKS), q({ text }));
  const ids = (text: string) => find(text).map((p) => p.id);
  it("finds the food perks for eat, food first", () => {
    expect(find("eat")[0]?.category).toBe("Food");
    expect(ids("eat")).toEqual(expect.arrayContaining(PERKS.filter((p) => p.category === "Food").map((p) => p.id)));
    expect(ids("eat")).not.toContain("linkedin-learning");
  });
  it("does not match inside words", () => {
    expect(ids("ice")).not.toContain("microsoft-365");
    expect(ids("art")).not.toContain("github-student-developer-pack");
  });
  it("still joins neighbouring words", () => expect(ids("metro card")).toContain("fair-fares-half-price-transit"));
});

describe("Spanish search (real data)", () => {
  const ids = (text: string) => filterPerks(PERKS, q({ text })).map((p) => p.id);
  const need = (id: string) => PERKS.filter(NEEDS.find((n) => n.id === id)!.match).map((p) => p.id);
  const transit = PERKS.filter((p) => p.category === "Transit").map((p) => p.id);
  it.each([
    [["comida", "hambre", "despensa"], need("food")],
    [["dinero", "plata", "becas"], need("money")],
    [["trabajo", "empleo", "pasant\u00edas"], need("job")],
    [["computadora", "port\u00e1til", "ordenador"], need("laptop")],
    [["salud", "terapia", "psic\u00f3logo"], need("talk")],
    [["transporte", "tren", "autob\u00fas"], transit],
  ])("%s find their need", (words, expected) => {
    expect(expected.length).toBeGreaterThan(0);
    for (const word of words) expect(ids(word), word).toEqual(expected);
  });
  it("\"comida gratis\" finds the free food perks", () => {
    const free = need("food").filter((id) => PERKS.find((p) => p.id === id)!.cost === "free");
    expect(free.length).toBeGreaterThan(0);
    expect(ids("comida gratis")).toEqual(free);
  });
  it("treats capitals and missing accents the same", () => expect(ids("PSICOLOGO")).toEqual(ids("psic\u00f3logo")));
  it("uses no word that our English text uses", () => {
    const text = PERKS.map((p) => [p.name, p.blurb, p.summary, p.category, p.keywords ?? ""].join(" ")).join(" ").toLowerCase();
    for (const word of SPANISH.keys()) expect(text, word).not.toMatch(new RegExp(`\\b${word}\\b`));
  });
});
