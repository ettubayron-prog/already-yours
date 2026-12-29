import { describe, expect, it } from "vitest";
import { validatePerks } from "./validate";
import type { Perk } from "./types";

const TODAY = "2026-12-18";
const ok = (o: Partial<Perk> = {}): Perk => ({
  id: "adobe-cc",
  name: "Adobe",
  category: "Software",
  colleges: "all",
  summary: "Free apps.",
  blurb: "Free apps",
  cost: "free",
  value: "Free",
  emoji: "🎨",
  howToClaim: ["Sign in."],
  sourceUrl: "https://www.cuny.edu/",
  lastVerified: "2026-12-01",
  addedOn: "2026-12-01",
  ...o,
});
const v = (perks: Perk[], url = "https://example.com") => validatePerks(perks, url);
const bad = (o: object) => ok(o as Partial<Perk>);

describe("validatePerks", () => {
  it("accepts a valid perk", () => expect(v([ok()])).toEqual([]));
  it("needs a period with a dollar value, and no period without one", () => {
    const priced = { valueUsd: 5, priceSource: "https://example.com" };
    expect(v([ok(priced)])[0]).toContain("period");
    expect(v([bad({ ...priced, period: "weekly" })])[0]).toContain("period");
    expect(v([ok({ period: "year" })])[0]).toContain("period");
    expect(v([ok({ ...priced, period: "once" })])).toEqual([]);
  });
  it("rejects a price with no source", () => {
    expect(v([ok({ price: "$5" })])[0]).toContain("priceSource");
    expect(v([ok({ price: "$5", priceSource: "https://example.com" })])).toEqual([]);
  });
  it("rejects duplicate ids", () => {
    const e = v([ok(), ok({ emoji: "💵" })]);
    expect(e.length).toBe(1);
    expect(e[0]).toContain("adobe-cc");
  });
  it("rejects ids with spaces, capitals or slashes", () => {
    for (const id of ["Adobe CC", "a/b", "Adobe", "a--b", ""]) {
      const e = v([ok({ id })]);
      expect(e.length, id).toBeGreaterThan(0);
    }
  });
  it("rejects unknown category", () => {
    const e = v([bad({ category: "Nope" })]);
    expect(e[0]).toContain("adobe-cc");
  });
  it("rejects unknown college id", () => {
    const e = v([bad({ colleges: ["bmcc", "mars"] })]);
    expect(e[0]).toContain("mars");
  });
  it("rejects http source url", () => {
    const e = v([ok({ sourceUrl: "http://www.cuny.edu/" })]);
    expect(e[0]).toContain("adobe-cc");
  });
  it("rejects malformed date and impossible dates", () => {
    expect(v([ok({ lastVerified: "12/18/2026" })]).length).toBe(1);
    expect(v([ok({ lastVerified: "2026-02-31" })]).length).toBe(1);
  });
  it("allows reopens only as a real date on a closed perk", () => {
    expect(v([ok({ closed: true, reopens: "2026-01-01" })])).toEqual([]);
    expect(v([ok({ closed: true, reopens: "2027-02-30" })])).toHaveLength(1);
    expect(v([ok({ reopens: "2027-01-26" })])).toHaveLength(1);
  });
  it("takes a phone only as 212-555-0100", () => {
    expect(v([ok({ phone: "212-555-0100" })])).toEqual([]);
    expect(v([ok({ phone: "(212) 555-0100" })])).toHaveLength(1);
  });
  it("rejects empty summary or howToClaim", () => {
    expect(v([ok({ summary: " " })]).length).toBe(1);
    expect(v([ok({ howToClaim: [] })]).length).toBe(1);
  });
  it("rejects card blurbs over 6 words", () => {
    expect(v([ok({ blurb: "one two three four five six seven" })]).length).toBe(1);
  });
  it("accepts a perk with eligibility and a future expires", () =>
    expect(v([ok({ eligibility: ["Full-time only."], expires: "2027-01-01" })])).toEqual([]));
  const detail = { gets: ["x"], keep: ["x"] };
  it("accepts paid and grant costs", () =>
    expect(v([ok({ cost: "paid", ...detail }), ok({ id: "b", cost: "grant", emoji: "💵", ...detail })])).toEqual([]));
  it("wants what you get and how to keep it on grants and loans", () => {
    expect(v([ok({ cost: "grant" })]).join()).toContain("needs gets");
    expect(v([ok({ value: "Free loan", gets: ["x"] })]).join()).toContain("needs gets");
    expect(v([ok({ cost: "grant", gets: ["x"], nothingToKeep: true })])).toEqual([]);
  });
  it("rejects an unknown cost", () => expect(v([bad({ cost: "cheap" })])[0]).toContain("cost"));
  it("rejects a shared emoji and an empty value", () => {
    expect(v([ok(), ok({ id: "b" })]).join()).toContain("emoji");
    expect(v([ok({ value: " " })]).join()).toContain("value");
  });
  it("rejects malformed expires", () => {
    expect(v([ok({ expires: "soon" })]).length).toBe(1);
    expect(v([ok({ expires: "2026-13-01" })]).length).toBe(1);
  });
  // An offer that ran out must never stop a deploy: the site hides it (dates.test.ts) and the weekly check lists it.
  it("accepts an offer that already expired", () => expect(v([ok({ expires: "2026-12-17" })])).toEqual([]));
  it("accepts expires equal to today", () => expect(v([ok({ expires: TODAY })])).toEqual([]));
  it("rejects placeholder PORTFOLIO_URL", () => {
    const e = v([ok()], "PORTFOLIO_URL");
    expect(e.length).toBe(1);
    expect(e[0]).toContain("PORTFOLIO_URL");
  });
  it("accepts real portfolio url", () => expect(v([ok()], "https://example.com")).toEqual([]));
});
