import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// Runs public/sw.js against a pretend browser, with one page missing and an open tab on an address that now redirects.
function worker() {
  const on: Record<string, (e: { waitUntil: (p: Promise<unknown>) => void }) => void> = {};
  const stored = new Map<string, Set<string>>([["site-v1", new Set(["/old"])]]);
  const cache = (name: string) => {
    const set = stored.get(name) ?? stored.set(name, new Set()).get(name)!;
    return { put: async (path: string) => void set.add(path), addAll: async (paths: string[]) => paths.forEach((p) => set.add(p)) };
  };
  const self = {
    addEventListener: (type: string, fn: (typeof on)[string]) => (on[type] = fn),
    skipWaiting: async () => {},
    clients: { claim: async () => {}, matchAll: async () => [{ url: "https://site.test/moved" }] },
  };
  const caches = { open: async (n: string) => cache(n), keys: async () => [...stored.keys()], delete: async (n: string) => stored.delete(n) };
  const fetch = async (path: string) => {
    const response = { ok: path !== "/app", redirected: path === "/moved", text: async () => `<script src="/_next/static/a.js"></script>`, clone: () => response };
    return response;
  };
  new Function("self", "caches", "fetch", "location", readFileSync("public/sw.js", "utf8"))(self, caches, fetch, { origin: "https://site.test" });
  const run = (type: string) => new Promise((done, fail) => on[type]({ waitUntil: (p) => p.then(done, fail) }));
  return { run, stored };
}

describe("offline copy", () => {
  it("installs with a missing page, skipping it and anything that redirects", async () => {
    const { run, stored } = worker();
    await run("install");
    expect([...stored.get("site-v2")!].sort()).toEqual(["/", "/_next/static/a.js", "/offline.html"]);
  });

  it("drops the copy the last version saved", async () => {
    const { run, stored } = worker();
    await run("install");
    await run("activate");
    expect([...stored.keys()]).toEqual(["site-v2"]);
  });
});
