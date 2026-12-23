import { describe, expect, it } from "vitest";
import { classify, report } from "./links";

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
