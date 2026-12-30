import { afterEach, describe, expect, it, vi } from "vitest";
import { beforeSend, outPath } from "./count";

function visit(search: string, store = new Map<string, string>()) {
  vi.stubGlobal("location", { search });
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => store.set(k, v),
    removeItem: (k: string) => store.delete(k),
  });
  return beforeSend({ type: "pageview", url: `https://alreadyyours.vercel.app/app${search}#find` });
}

afterEach(() => vi.unstubAllGlobals());

describe("what analytics receives", () => {
  it("never gets what a student typed, their college or anything after the path", () => {
    expect(visit("?college=bmcc&need=food&q=my+name+is+ana")?.url).toBe("https://alreadyyours.vercel.app/app");
  });

  it("stops counting a device that opened ?count=off, until ?count=on", () => {
    const store = new Map<string, string>();
    expect(visit("?count=off", store)).toBeNull();
    expect(visit("", store)).toBeNull();
    expect(visit("?count=on", store)).not.toBeNull();
    expect(visit("", store)).not.toBeNull();
  });

  it("still counts when the browser blocks storage", () => {
    vi.stubGlobal("location", { search: "" });
    vi.stubGlobal("localStorage", undefined);
    expect(beforeSend({ type: "pageview", url: "https://alreadyyours.vercel.app/" })?.url).toBe("https://alreadyyours.vercel.app/");
  });
});

describe("links followed off the site", () => {
  it("are named by site and path, without the query", () => {
    expect(outPath("https://www.nyc.gov/site/idnyc/faq.page?x=1#top", "alreadyyours.vercel.app")).toBe("/out/www.nyc.gov/site/idnyc/faq.page");
  });

  it("are not counted for our own pages, email or phone links", () => {
    for (const href of ["https://alreadyyours.vercel.app/perks/idnyc", "mailto:someone@cuny.edu", "tel:311"]) {
      expect(outPath(href, "alreadyyours.vercel.app")).toBeNull();
    }
  });
});
