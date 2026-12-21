import { afterEach, describe, expect, it, vi } from "vitest";
import { collegeLabel, parseClaimed, parseCollege, progress, read, toggleClaimed, write } from "./personal";
import type { Perk } from "./types";

const p = (id: string, o: Partial<Perk> = {}): Perk => ({
  id, name: id, category: "Other", colleges: "all", cost: "free", value: "Free", emoji: id, blurb: "x", summary: "x",
  howToClaim: ["x"], sourceUrl: "https://example.com", lastVerified: "2026-12-20", ...o,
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
