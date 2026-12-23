import { describe, expect, it } from "vitest";
import { PERKS } from "../data/perks";
import { countStep } from "./motion";
import { isSensitive } from "./needs";

describe("motion", () => {
  it("counts from the old number to exactly the new one", () => {
    expect([countStep(0, 304, 0), countStep(0, 304, 1), countStep(0, 304, 5), countStep(304, 0, 1)]).toEqual([0, 304, 304, 0]);
    expect(countStep(0, 100, 0.5)).toBeGreaterThan(50);
  });
  it("keeps counseling, crisis and emergency claims quiet", () => {
    const quiet = PERKS.filter(isSensitive).map((p) => p.id);
    expect(quiet).toEqual(expect.arrayContaining(["bmcc-counseling", "cuny-crisis-text-line", "queens-student-emergency-grant", "york-emergency-relief-fund"]));
    expect(quiet).not.toContain("microsoft-365");
  });
});
