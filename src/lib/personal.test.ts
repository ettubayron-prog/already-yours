import vercel from "../../vercel.json";
import { ES } from "../data/es";
import { PERKS } from "../data/perks";
import { afterEach, describe, expect, it, vi } from "vitest";
import { aboutCollege, collegeLabel, moreLikeThis, parseClaimed, parseCollege, progress, read, savingsText, shareText, toggleClaimed, unlockedUsd, write, yearlyTotal } from "./personal";
import type { Perk } from "./types";

const p = (id: string, o: Partial<Perk> = {}): Perk => ({
  id, name: id, category: "Laptops", colleges: "all", cost: "free", value: "Free", emoji: id, blurb: "x", summary: "x",
  howToClaim: ["x"], sourceUrl: "https://example.com", lastVerified: "2026-12-20", addedOn: "2026-12-18", ...o,
});
const perks = [p("a"), p("b", { colleges: ["bmcc"] }), p("c", { colleges: ["york"] }), p("d", { closed: true })];

describe("college memory", () => {
  afterEach(() => vi.unstubAllGlobals());
  it("saves to localStorage", () => {
    const store = new Map<string, string>();
    vi.stubGlobal("localStorage", { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v) });
    store.set("saved-before", "bmcc");
    expect(read("saved-before")).toBe("bmcc");
    write("college", "york");
    expect(store.get("college")).toBe("york");
  });
  it("keeps the choice for the visit when storage throws", () => {
    const boom = () => { throw new Error("blocked"); };
    vi.stubGlobal("localStorage", { getItem: boom, setItem: boom });
    expect(read("never-set")).toBe("");
    write("blocked-key", "bmcc");
    expect(read("blocked-key")).toBe("bmcc");
  });
  it("ignores unknown saved values", () => {
    expect(parseCollege("mars")).toBe("");
    expect(parseCollege("all")).toBe("all");
    expect(collegeLabel("bmcc")).toBe("BMCC");
    expect(collegeLabel("all")).toBe("CUNY");
  });
});

describe("a list with one line per college", () => {
  it("finds the visitor's line, in both languages", () => {
    const lines = PERKS.find((p) => p.id === "cuny-child-care")!.eligibility!;
    expect(lines.filter((l) => aboutCollege(l, "hostos"))).toEqual(["Hostos: 6 weeks to 5 years"]);
    expect(lines.map((l) => ES[l]).filter((l) => aboutCollege(l, "hostos"))).toEqual(["Hostos: de 6 semanas a 5 años"]);
    expect(lines.filter((l) => aboutCollege(l, ""))).toEqual([]);
    expect(lines.filter((l) => aboutCollege(l, "all"))).toEqual([]);
  });
});

describe("saved Got it? marks", () => {
  // The stored form on students' phones today: ids in one comma-separated string. Changing it needs a migration.
  it("still reads what phones have saved", () => {
    expect(parseClaimed("nyt-digital-pass,wsj-academic-pass")).toEqual(["nyt-digital-pass", "wsj-academic-pass"]);
  });

  it("follows every renamed perk, so a mark is never lost by an update", () => {
    const moved = vercel.redirects.filter((r) => r.source.startsWith("/perks/"));
    expect(moved.length).toBeGreaterThan(0);
    for (const { source, destination } of moved) {
      expect(parseClaimed(source.replace("/perks/", ""))).toEqual([destination.replace("/perks/", "")]);
    }
  });
});

describe("sharing", () => {
  it("says who can get it", () => {
    expect(shareText(p("Microsoft 365"))).toBe("You can get Microsoft 365 free as a CUNY student");
    expect(shareText(p("Pantry", { colleges: ["lehman"] }))).toBe("You can get Pantry free as a Lehman student");
    expect(shareText(p("Fair Fares", { cost: "discount", value: "Half price" }))).toBe("Fair Fares (Half price) for CUNY students");
  });
  it("does not name one college for a perk several colleges share", () => {
    expect(shareText(p("ASAP", { colleges: ["bmcc", "york"], value: "Free OMNY" }))).toBe("ASAP: Free OMNY, at some CUNY colleges");
  });
  it("keeps the condition a friend needs to know", () => {
    expect(shareText(p("Tax Prep", { tag: "Income limits" }))).toBe("You can get Tax Prep free as a CUNY student (Income limits)");
    expect(shareText(p("Pantry", { colleges: ["lehman"], tag: "Lehman only" }))).toBe("You can get Pantry free as a Lehman student");
  });
  it("says money has to be applied for, and when something is closed", () => {
    expect(shareText(p("Emergency grant", { cost: "grant", value: "Grant", colleges: ["york"] }))).toBe("Emergency grant: money York students can apply for");
    expect(shareText(p("Emergency grant", { cost: "grant", value: "Up to $3,000", colleges: ["york"] }))).toBe("Emergency grant (Up to $3,000): money York students can apply for");
    expect(shareText(p("Spring Forward", { cost: "paid", value: "$20/hr", closed: true }))).toBe("Spring Forward is closed right now (for CUNY students)");
  });
  it("suggests only same-category perks the visitor can get", () => {
    const ids = (c: "" | "bmcc") => moreLikeThis([...perks, p("e")], p("a"), c).map((x) => x.id);
    expect(ids("")).toEqual(["e"]);
    expect(ids("bmcc")).toEqual(["b", "e"]);
  });
});

describe("claimed progress", () => {
  it("toggles ids on and off", () => {
    const one = toggleClaimed("", "a");
    expect(parseClaimed(one)).toEqual(["a"]);
    expect(toggleClaimed(one, "a")).toBe("");
  });
  it("counts only open perks this college can get", () => {
    expect(progress(perks, "bmcc", ["a", "c", "d"])).toEqual({ done: 1, total: 2 });
    expect(progress(perks, "all", ["a", "c", "d"])).toEqual({ done: 2, total: 3 });
  });
});

describe("savings", () => {
  it("keeps recurring per year (month x 12) apart from one-time", () =>
    expect(unlockedUsd(PERKS, ["microsoft-365", "nyt-digital-pass", "intrepid-free-cuny", "whitney-free-25-and-under", "adobe-express"])).toEqual({ perYear: 304, once: 62 }));
  it("adds up a year of the priced perks and skips one-time ones", () =>
    expect(yearlyTotal(PERKS.filter((x) => ["microsoft-365", "nyt-digital-pass", "wsj-academic-pass", "intrepid-free-cuny"].includes(x.id)))).toBe(772));
  it("is 0 with nothing claimed", () => expect(unlockedUsd(PERKS, [])).toEqual({ perYear: 0, once: 0 }));
  it("words each case on one line, never empty so the page keeps its height", () => {
    expect(savingsText({ perYear: 304, once: 62 })).toBe("$304 a year + $62 one-time you don't pay");
    expect(savingsText({ perYear: 304, once: 0 })).toBe("$304 a year you don't pay");
    expect(savingsText({ perYear: 0, once: 38 })).toBe("$38 one-time you don't pay");
    expect(savingsText({ perYear: 0, once: 0 })).toBe("Tap Got it? on what you already use");
  });
});
