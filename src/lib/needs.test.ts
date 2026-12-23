import { describe, expect, it } from "vitest";
import { PERKS } from "../data/perks";
import { byCategory, NEEDS, topPicks } from "./needs";
import { available } from "./personal";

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
    expect(groups.flatMap((g) => g.perks)).toHaveLength(mine.length);
  });
  it("has five first picks, open to every student", () => {
    const picks = topPicks(PERKS);
    expect(picks).toHaveLength(5);
    expect(picks.every((p) => p.colleges === "all" && !p.tag)).toBe(true);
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
