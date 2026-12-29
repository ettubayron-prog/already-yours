import { describe, expect, it } from "vitest";
import { classify, ending, overdue, reopening, report } from "./links";

describe("classify", () => {
  it("calls only 404, 410 and DNS failures broken", () => {
    expect([classify({ status: 404 }), classify({ status: 410 }), classify({ error: "ENOTFOUND" })]).toEqual(["broken", "broken", "broken"]);
  });
  it("leaves blocks, timeouts and server errors to a person", () => {
    for (const r of [{ status: 403 }, { status: 429 }, { status: 500 }, { error: "TimeoutError" }, { error: "EAI_AGAIN" }, { error: "ECONNRESET" }]) expect(classify(r)).toBe("check");
  });
  it("passes a page that answers", () => expect(classify({ status: 200 })).toBe("ok"));
});

describe("report", () => {
  it("lists broken links with their perks, then the ones to check by hand", () => {
    const text = report([
      { url: "https://a.test", ids: ["x", "y"], status: 404 },
      { url: "https://b.test", ids: ["z"], status: 403 },
      { url: "https://c.test", ids: ["ok"], status: 200 },
    ]);
    expect(text.broken).toBe(1);
    expect(text.body).toContain("- https://a.test (404): x, y");
    expect(text.body).toContain("Check by hand");
    expect(text.body).not.toContain("c.test");
  });
});

describe("overdue", () => {
  const perks = [
    { id: "at-35", lastVerified: "2026-12-01" },
    { id: "at-36", lastVerified: "2026-11-30" },
  ];
  it("lists only perks checked more than 35 days ago", () => expect(overdue(perks, "2027-01-05").map((p) => p.id)).toEqual(["at-36"]));
  it("puts them in the report even when no link is broken", () => {
    const r = report([], overdue(perks, "2027-01-05"));
    expect(r).toMatchObject({ broken: 0, overdue: 1 });
    expect(r.body).toContain("- at-36 (last checked 2026-11-30)");
  });
});
describe("reopening", () => {
  const perks = [
    { id: "in-7", closed: true, reopens: "2027-01-11" },
    { id: "in-8", closed: true, reopens: "2027-01-12" },
    { id: "past", closed: true, reopens: "2026-12-01" },
    { id: "open", reopens: "2027-01-05" },
    { id: "no-date", closed: true },
  ];
  it("lists closed perks due within 7 days or past, even with no broken link", () => {
    const r = report([], [], reopening(perks, "2027-01-04"));
    expect(r).toMatchObject({ broken: 0, reopening: 2 });
    expect(r.body).toContain("- in-7 (2027-01-11)\n- past (2026-12-01)");
  });
});

describe("ending", () => {
  const items = [
    { id: "long-gone", last: "2026-11-01" },
    { id: "offer", last: "2027-01-11" },
    { id: "later", last: "2027-03-01" },
  ];
  const ids = (today: string) => ending(items, today).map((x) => x.id);
  it("lists what ended or ends within 14 days", () => {
    expect(ids("2026-12-27")).toEqual(["long-gone"]);
    expect(ids("2026-12-28")).toEqual(["long-gone", "offer"]);
  });
  it("keeps listing it the day before, the day of and the day after", () => {
    for (const day of ["2027-01-10", "2027-01-11", "2027-01-12"]) expect(ids(day)).toEqual(["long-gone", "offer"]);
  });
  it("says whether it already ended, even with no broken link", () => {
    const r = report([], [], [], ending(items, "2027-01-11"), "2027-01-11");
    expect(r).toMatchObject({ broken: 0, ending: 2 });
    expect(r.body).toContain("## Expired or ending within 14 days");
    expect(r.body).toContain("- long-gone (ended 2026-11-01)\n- offer (ends 2027-01-11)");
  });
});
