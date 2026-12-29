import { describe, expect, it } from "vitest";
import { DEADLINES } from "../data/deadlines";
import { upcoming } from "./deadlines";

const d = (id: string, date: string) => ({ id, date, label: id, sourceUrl: "https://example.edu" });

describe("deadlines", () => {
  it("shows only the picked college's dates and everyone's", () => {
    const all = [{ ...d("b", "2027-01-02"), college: "baruch" as const }, d("all", "2027-01-03")];
    expect(upcoming(all, "2027-01-01", "bmcc").map((x) => x.id)).toEqual(["all"]);
    expect(upcoming(all, "2027-01-01", "baruch").map((x) => x.id)).toEqual(["b", "all"]);
    expect(upcoming(all, "2027-01-01")).toHaveLength(2);
  });
  it("sorts soonest first and drops past ones", () => {
    const all = ["06", "01", "05", "02", "04", "03", "07"].map((n) => d(n, `2027-01-${n}`));
    expect(upcoming(all, "2027-01-02").map((x) => x.id)).toEqual(["02", "03", "04", "05", "06", "07"]);
  });
  it("is empty after the last date", () => {
    expect(upcoming(DEADLINES, "2027-02-02")).toEqual([]);
  });
  it("has real dates, unique ids and https sources", () => {
    expect(new Set(DEADLINES.map((x) => x.id)).size).toBe(DEADLINES.length);
    for (const x of DEADLINES) {
      expect(new Date(x.date).toISOString().slice(0, 10)).toBe(x.date);
      expect(x.sourceUrl).toMatch(/^https:\/\//);
    }
  });
});
