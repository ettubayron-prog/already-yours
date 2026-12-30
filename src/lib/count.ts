// Everything the site sends to Vercel Web Analytics goes through here. The free plan counts page views only.
import { pageview } from "@vercel/analytics";
import type { BeforeSend } from "@vercel/analytics/next";

export const beforeSend: BeforeSend = (event) => {
  try {
    // For the owner: open any page with ?count=off and this device stops being counted.
    const flag = new URLSearchParams(location.search).get("count");
    if (flag === "off") localStorage.setItem("va-disable", "1");
    if (flag === "on") localStorage.removeItem("va-disable");
    if (localStorage.getItem("va-disable")) return null;
  } catch {}
  // Only the path leaves the device: the address also holds what was typed in the search box.
  const url = new URL(event.url);
  url.search = "";
  url.hash = "";
  return { ...event, url: url.toString() };
};

// Counted as pages nobody visits, so they show up in the free dashboard. See docs/metrics.md.
export const countPick = (college: string) => pageview({ route: "/picked/[college]", path: `/picked/${college}` });
export const countNoResults = () => pageview({ route: "/no-results", path: "/no-results" });
export const countOut = (path: string) => pageview({ route: "/out", path });

export function outPath(href: string, ownHost: string): string | null {
  const url = new URL(href);
  return /^https?:$/.test(url.protocol) && url.host !== ownHost ? `/out/${url.host}${url.pathname}` : null;
}
