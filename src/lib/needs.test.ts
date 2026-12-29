import { describe, expect, it } from "vitest";
import { PERKS } from "../data/perks";
import { byCategory, headlinePerks, NEEDS, shownCount, topPicks } from "./needs";
import { available, yearlyTotal } from "./personal";

const ids = (need: string) => PERKS.filter(NEEDS.find((n) => n.id === need)!.match).map((p) => p.id);

describe("needs", () => {
  it.each([
    ["food", "bmcc-panther-pantry"],
    ["money", "bcc-petrie-emergency-grant"],
    ["money", "nyc-free-tax-prep"],
    ["laptop", "bmcc-student-laptop-loaner"],
    ["job", "cuny-career-launch"],
    ["talk", "bmcc-counseling"],
    ["fun", "911-museum-free-cuny"],
  ])("%s includes %s", (need, id) => expect(ids(need)).toContain(id));
  it("keeps unrelated perks out", () => {
    expect(ids("job")).not.toContain("nyc-free-tax-prep");
    expect(ids("laptop")).not.toContain("microsoft-365");
  });
});

describe("grouped list", () => {
  it("puts food and money first, museums last, and loses nothing", () => {
    const mine = available(PERKS, "bmcc");
    const groups = byCategory(mine);
    expect(groups.slice(0, 2).map((g) => g.category)).toEqual(["Food", "Money & careers"]);
    expect(groups.at(-1)!.category).toBe("Museums & culture");
    expect(new Set(groups.flatMap((g) => g.perks)).size).toBe(mine.length);
  });
  it("has five first picks, open to every student", () => {
    const picks = topPicks(PERKS);
    expect(picks).toHaveLength(5);
    expect(picks.every((p) => p.colleges === "all" && !p.tag)).toBe(true);
  });
});

describe("home headline", () => {
  it("opens with two open, free perks that have a yearly price", () => {
    const top = headlinePerks(PERKS);
    expect(top.map((p) => p.id)).toEqual(["wsj-academic-pass", "nyt-digital-pass"]);
    expect(top.every((p) => p.cost === "free" && yearlyTotal([p]) > 0 && !p.closed && !p.eligibility?.join(" ").includes("Confirm participation"))).toBe(true);
  });
});

describe("plain English", () => {
  const text = (p: (typeof PERKS)[number]) => [p.name, p.summary, p.blurb, ...(p.eligibility ?? []), ...p.howToClaim].join(" | ");
  it("explains SNAP, matriculated and FAFSA where a perk uses them", () => {
    for (const p of PERKS) {
      const t = text(p);
      if (/\bSNAP\b/.test(t)) expect(t, p.id).toContain("food stamps");
      if (/matriculat/i.test(t)) expect(t, p.id).toContain("degree program");
      if (/FAFSA/.test(t)) expect(t, p.id).toContain("financial aid form");
      expect(t, p.id).not.toMatch(/food insecur/i);
    }
  });
});

describe("final fixes", () => {
  const get = (id: string) => PERKS.find((p) => p.id === id)!;
  it("opens Money & careers with both ASAP perks and lists them under Transit too", () => {
    const groups = byCategory(PERKS);
    const of = (c: string) => groups.find((g) => g.category === c)!.perks.map((p) => p.id);
    expect(of("Money & careers").slice(0, 2).sort()).toEqual(["cuny-ace", "cuny-asap"]);
    expect(of("Transit")).toEqual(expect.arrayContaining(["cuny-ace", "cuny-asap"]));
  });
  it("shows a group of 6 or fewer whole", () => expect([shownCount(3), shownCount(6), shownCount(7)]).toEqual([3, 6, 4]));
  it("picks the Wall Street Journal instead of Adobe Express", () => {
    const ids = topPicks(PERKS).map((p) => p.id);
    expect(ids).toContain("wsj-academic-pass");
    expect(ids).not.toContain("adobe-express");
  });
  it("states Hunter's real fines", () => {
    const { eligibility = [], ends = [] } = get("hunter-laptop-loan");
    const text = [...eligibility, ...ends].join(" ");
    for (const part of ["$40 per hour", "$10 per 15 minutes", "$50 per day", "$1,000 (Dell, Lenovo, Chromebook) or $2,000 (MacBook)", "degree program"]) expect(text).toContain(part);
  });
  it("keeps opening hours out of the numbered steps", () => {
    for (const p of PERKS) for (const step of p.howToClaim) expect(step, p.id).not.toMatch(/\b(Mon|Tue|Wed|Thu|Fri)\b|Open daily|\d [ap]\.m\./);
    expect(get("bmcc-panther-pantry").hours).toContain("Mon–Fri");
  });
});
