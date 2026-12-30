import { current, nyDay } from "./dates";
import { afterEach, describe, expect, it, vi } from "vitest";
import robots from "../app/robots";
import sitemap from "../app/sitemap";
import { COLLEGES } from "../data/colleges";
import { PERKS } from "../data/perks";
import { collegeMeta, collegePerks } from "./college";
import { SITE_URL } from "./config";
import { available, read, saveCollegeIfUnset, write } from "./personal";

describe("college pages", () => {
  it("splits available() into own perks then CUNY-wide ones, in the same order", () => {
    for (const c of COLLEGES) {
      const { own, cuny } = collegePerks(PERKS, c.id);
      expect([...own, ...cuny]).toEqual(available(PERKS, c.id));
      expect(own.every((p) => p.colleges !== "all" && p.colleges.includes(c.id))).toBe(true);
    }
  });
  it("gives every college a unique title and description with real counts", () => {
    const metas = COLLEGES.map((c) => collegeMeta(PERKS, c.id));
    expect(new Set(metas.map((m) => m.title)).size).toBe(COLLEGES.length);
    expect(new Set(metas.map((m) => m.description)).size).toBe(COLLEGES.length);
    expect(collegeMeta(PERKS, "bmcc").title).toBe("BMCC student perks and discounts | Already Yours");
    expect(collegeMeta(PERKS, "bmcc").h1).toBe(`${available(PERKS, "bmcc").length} perks and discounts for BMCC students`);
  });
  it("says so when a college has no perks of its own", () => {
    const none = collegeMeta(PERKS.filter((p) => p.colleges === "all"), "york");
    expect(none.description).toContain("no York-only perks");
  });
});

describe("saveCollegeIfUnset", () => {
  afterEach(() => vi.unstubAllGlobals());
  it("saves on a first visit and never replaces a saved choice or a skip", () => {
    const store = new Map<string, string>();
    vi.stubGlobal("localStorage", { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v) });
    for (const saved of ["york", "all"]) {
      write("college", saved);
      saveCollegeIfUnset("bmcc");
      expect(read("college")).toBe(saved);
    }
    write("college", "");
    saveCollegeIfUnset("bmcc");
    expect(read("college")).toBe("bmcc");
  });
});

describe("sitemap and robots", () => {
  it("lists home, every current perk and every college in both languages, not /go", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).toHaveLength(2 * (1 + current(PERKS, nyDay(new Date())).length + COLLEGES.length));
    expect(urls).toContain(`${SITE_URL}/college/bmcc`);
    expect(urls).toContain(`${SITE_URL}/es/college/bmcc`);
    expect(urls).toContain(`${SITE_URL}/es`);
    expect(urls.some((u) => u.includes("/go/"))).toBe(false);
    expect(robots()).toMatchObject({ rules: { disallow: "/go/" }, sitemap: `${SITE_URL}/sitemap.xml` });
  });
});
