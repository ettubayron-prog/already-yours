import { describe, expect, it } from "vitest";
import { PERKS } from "../data/perks";
import { stillFree } from "./winter";

const idnyc = PERKS.find((p) => p.id === "idnyc")!;

describe("IDNYC free window (New York time)", () => {
  it("says free through the end of Dec 31", () => {
    expect(stillFree(idnyc.freeUntil!, new Date("2026-12-31T23:59:00-05:00"))).toBe(true);
  });
  it("stops saying it on Jan 1", () => {
    expect(stillFree(idnyc.freeUntil!, new Date("2027-01-01T00:00:00-05:00"))).toBe(false);
  });
  it("never says free in the text that stays", () => {
    expect(idnyc.cost).toBe("unlisted");
    expect(JSON.stringify({ ...idnyc, freeUntil: undefined, sourceUrl: "" })).not.toMatch(/free/i);
  });
});
