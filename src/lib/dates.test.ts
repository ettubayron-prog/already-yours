import { describe, expect, it } from "vitest";
import { DEADLINES } from "../data/deadlines";
import { PERKS } from "../data/perks";
import { current, isExpired, isPast, nyDay, openingLabel } from "./dates";
import { upcoming } from "./deadlines";
import { headlinePerks } from "./needs";
import { winterNotice } from "./winter";

describe("nyDay: the New York day", () => {
  it.each([
    // Winter time: New York midnight is 05:00 UTC.
    ["2027-01-01T04:59:59Z", "2026-12-31"],
    ["2027-01-01T05:00:00Z", "2027-01-01"],
    // Spring forward, Mar 14 2027: that day starts at 05:00 UTC, the next one at 04:00 UTC.
    ["2027-03-14T04:59:59Z", "2027-03-13"],
    ["2027-03-14T05:00:00Z", "2027-03-14"],
    ["2027-03-15T03:59:59Z", "2027-03-14"],
    ["2027-03-15T04:00:00Z", "2027-03-15"],
    // Fall back, Nov 7 2027: that day starts at 04:00 UTC, the next one at 05:00 UTC.
    ["2027-11-07T03:59:59Z", "2027-11-06"],
    ["2027-11-07T04:00:00Z", "2027-11-07"],
    ["2027-11-08T04:59:59Z", "2027-11-07"],
    ["2027-11-08T05:00:00Z", "2027-11-08"],
  ])("%s is %s", (instant, day) => expect(nyDay(new Date(instant))).toBe(day));
});

// The day before, the day of and the day after a date.
const around = ["2027-01-10", "2027-01-11", "2027-01-12"];

describe("an offer with an end date", () => {
  const offer = { id: "a", expires: "2027-01-11" };
  it("is good through its last day and gone the day after", () => expect(around.map((d) => isExpired(offer, d))).toEqual([false, false, true]));
  const list: { id: string; expires?: string }[] = [offer, { id: "b" }];
  it("leaves the list the day after, and others stay", () =>
    expect(around.map((d) => current(list, d).map((p) => p.id))).toEqual([["a", "b"], ["a", "b"], ["b"]]));
  it("is kept while the day is unknown", () => expect(isPast("2027-01-11", "")).toBe(false));
});

describe("a closed perk with a reopening date", () => {
  it("never claims it is open", () =>
    expect(around.map((d) => openingLabel("2027-01-11", d))).toEqual(["Opens Jan 11", "Set to open Jan 11. Check first.", "Set to open Jan 11. Check first."]));
  it("says the planned date while the day is unknown", () => expect(openingLabel("2027-01-11", "")).toBe("Opens Jan 11"));
  it("keeps dates off the card tags, which cannot change by themselves", () => {
    for (const p of PERKS) expect(p.tag ?? "", p.id).not.toMatch(/\b(Jan|Feb|Mar|Apr|May|June?|July?|Aug|Sep|Oct|Nov|Dec)[a-z]* \d/);
  });
});

describe("deadlines on the real list", () => {
  const ids = (day: string) => upcoming(DEADLINES, day).map((d) => d.id);
  it("shows the IDNYC date through Dec 31 and not on Jan 1", () =>
    expect(["2026-12-30", "2026-12-31", "2027-01-01"].map((d) => ids(d).includes("idnyc-free"))).toEqual([true, true, false]));
  it("never says a place is open on a date nobody has checked", () => {
    for (const d of DEADLINES) expect(d.label, d.id).not.toMatch(/\b(reopens|applications open)\b/i);
  });
});

describe("the headline", () => {
  it("is built from offers with no end date", () => expect(headlinePerks(PERKS).filter((p) => p.expires)).toEqual([]));
});

describe("winter notice closures", () => {
  const at = (day: string) => winterNotice(day);
  it("lists only the closures still to come", () => {
    expect(at("2026-12-31")).toContain("Colleges are closed Dec 31, Jan 1 and Jan 18.");
    expect(at("2027-01-01")).toContain("Colleges are closed Jan 1 and Jan 18.");
    expect(at("2027-01-02")).toContain("Colleges are closed Jan 18.");
    expect(at("2027-01-18")).toContain("Colleges are closed Jan 18.");
    expect(at("2027-01-19")).toBe("Winter break: hours may change. Call before you go.");
  });
});
