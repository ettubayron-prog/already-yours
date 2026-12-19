import { describe, expect, it } from "vitest";
import { pickSample } from "./pick-sample";

const seeded = () => {
  let s = 42;
  return () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296);
};
const items = Array.from({ length: 20 }, (_, i) => i);

describe("pickSample", () => {
  it("returns n distinct items", () => {
    const out = pickSample(items, 7);
    expect(out).toHaveLength(7);
    expect(new Set(out).size).toBe(7);
  });
  it("returns all items when n >= items.length", () => {
    expect(pickSample(items, 50).sort((a, b) => a - b)).toEqual(items);
  });
  it("is deterministic with a seeded rand", () => {
    expect(pickSample(items, 5, seeded())).toEqual(pickSample(items, 5, seeded()));
  });
  it("does not mutate the input", () => {
    const copy = [...items];
    pickSample(items, 5);
    expect(items).toEqual(copy);
  });
});
