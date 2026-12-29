import { describe, expect, it } from "vitest";
import { PERKS } from "../data/perks";
import { current } from "./dates";
import { sortPerks } from "./filter";
import { closestNeeds, searchPerks } from "./search";
import { QUERIES } from "./search-queries";

const perks = current(sortPerks(PERKS), "2026-12-29");
const top3 = (text: string, college: Parameters<typeof searchPerks>[2] = "") =>
  searchPerks(perks, text, college).filter((p) => !p.closed).slice(0, 3).map((p) => p.id);

describe("what students type", () => {
  it("has at least 80 searches", () => expect(QUERIES.length).toBeGreaterThanOrEqual(80));

  it("only expects perks that exist", () => {
    const known = new Set(PERKS.map((p) => p.id));
    for (const [text, want] of QUERIES) expect(want.filter((id) => !known.has(id)), text).toEqual([]);
  });

  it("puts a right answer in the first three for at least 95% of them", () => {
    const misses = QUERIES.filter(([text, want, college = "" as const]) => !top3(text, college).some((id) => want.includes(id))).map(([text, , college = "" as const]) => `${text} ${college} -> ${top3(text, college).join(", ")}`);
    expect(misses.length / QUERIES.length, misses.join("\n")).toBeLessThanOrEqual(0.05);
  });

  it("returns nothing for nonsense", () => expect(top3("qzxv")).toEqual([]));
  it("does not turn a short word into another", () => expect(top3("cat")).toEqual([]));
});

describe("closestNeeds", () => {
  it("starts with the need the words are closest to", () => {
    expect(closestNeeds("fodd")[0].id).toBe("food");
    expect(closestNeeds("labtop")[0].id).toBe("laptop");
  });
  it("always offers three, food first when nothing is close", () => {
    expect(closestNeeds("qzxv").map((n) => n.id)).toEqual(["food", "money", "laptop"]);
  });
});
