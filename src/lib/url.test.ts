import { describe, expect, it } from "vitest";
import { readView, viewUrl } from "./url";

describe("the view in the address", () => {
  it("reads need, college and search", () =>
    expect(readView("?q=free+food&need=food&college=bmcc")).toEqual({ q: "free food", need: "food", college: "bmcc" }));

  it("ignores what it does not know", () => expect(readView("?need=cars&college=harvard&x=1")).toEqual({ q: "", need: "", college: "" }));

  it("round-trips every need with a college and a search", () => {
    for (const need of ["", "food", "money", "laptop", "job", "talk", "fun"] as const)
      for (const college of ["", "bmcc", "city-tech"] as const)
        for (const q of ["", "rent & food", "niños ", "a+b"]) {
          const view = { q, need, college };
          expect(readView(viewUrl("/", view).slice(1))).toEqual(view);
        }
  });

  it("is the bare path with nothing chosen, and keeps other parameters", () => {
    expect(viewUrl("/app", { q: "", need: "", college: "" })).toBe("/app");
    expect(viewUrl("/", { q: "x", need: "", college: "" }, "?ref=flyer")).toBe("/?ref=flyer&q=x");
  });

  it("leaves 'all colleges' out of the address", () => expect(viewUrl("/", { q: "", need: "", college: "all" })).toBe("/"));
});
