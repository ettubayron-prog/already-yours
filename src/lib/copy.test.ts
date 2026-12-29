import { describe, expect, it } from "vitest";
import { PERKS } from "../data/perks";

const lines = (p: (typeof PERKS)[number]) => [p.summary, ...[p.gets, p.eligibility, p.howToClaim, p.keep, p.ends].flatMap((l) => l ?? [])];

describe("perk page copy", () => {
  it.each(PERKS.map((p) => [p.id, p] as const))("%s reads for a student", (_, p) => {
    const all = lines(p);
    expect(all.join(" ")).not.toMatch(/page (does not|states|lists|gives)/i);
    expect(all.join(" ").split("Amount not published").length).toBeLessThanOrEqual(2);
    expect(new Set(all).size).toBe(all.length);
  });
});
