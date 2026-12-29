import { describe, expect, it } from "vitest";
import { showWinter } from "./winter";

const at = (iso: string) => showWinter(new Date(iso));

describe("winter break notice", () => {
  it("shows before the break", () => expect(at("2026-12-28T12:00:00-05:00")).toBe(true));
  it("shows during the break", () => {
    expect(at("2026-12-31T09:00:00-05:00")).toBe(true);
    expect(at("2027-01-18T09:00:00-05:00")).toBe(true);
  });
  it("lasts until the end of Jan 28 in New York", () => expect(at("2027-01-28T23:59:00-05:00")).toBe(true));
  it("is gone from Jan 29", () => {
    expect(at("2027-01-29T00:00:00-05:00")).toBe(false);
    expect(at("2027-12-31T12:00:00-05:00")).toBe(false);
  });
});
