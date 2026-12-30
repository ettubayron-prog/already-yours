// @ts-expect-error Next ships this copy without types.
import { compile, match } from "next/dist/compiled/path-to-regexp";
import { describe, expect, it } from "vitest";
import vercel from "../../vercel.json";

// Where vercel.json sends a path on the live host, using the same pattern syntax.
function follow(path: string) {
  for (const r of vercel.redirects.filter((r) => !("has" in r))) {
    const found = match(r.source)(path);
    if (found) return { to: compile(r.destination)(found.params), permanent: r.permanent };
  }
  return null;
}

describe("old Spanish addresses", () => {
  // Temporary, because the Spanish version may come back.
  it.each([
    ["/es", "/"],
    ["/es/app", "/app"],
    ["/es/college/hostos", "/college/hostos"],
    ["/es/perks/cuny-child-care", "/perks/cuny-child-care"],
    ["/es/go/idnyc", "/go/idnyc"],
    ["/remind/idnyc.es.ics", "/remind/idnyc.ics"],
    ["/remind/deadline-career-launch.es.ics", "/remind/deadline-career-launch.ics"],
  ])("sends %s to %s for now", (from, to) => {
    expect(follow(from)).toEqual({ to, permanent: false });
  });

  it("leaves English addresses alone", () => {
    for (const path of ["/", "/app", "/college/hostos", "/perks/idnyc", "/remind/idnyc.ics", "/essay"]) expect(follow(path)).toBeNull();
  });
});
