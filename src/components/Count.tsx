"use client";

import { Analytics } from "@vercel/analytics/next";
import { useEffect } from "react";
import { beforeSend, countOut, outPath } from "@/lib/count";

export default function Count() {
  // One listener for every official link, on any page.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.("a[href]") as HTMLAnchorElement | null;
      const path = link && outPath(link.href, location.host);
      if (path) countOut(path);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return <Analytics beforeSend={beforeSend} />;
}
