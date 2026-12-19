"use client";

import { useEffect } from "react";

// Leaving at once would cancel the Analytics page view, so wait for its request to finish.
// shortcut: relies on the request URL ending in /view; if Vercel renames it, every claim waits the 1.5s cap.
export default function Redirect({ to }: { to: string }) {
  useEffect(() => {
    const start = Date.now();
    const timer = setInterval(() => {
      const sent = performance.getEntriesByType("resource").some((e) => new URL(e.name).pathname.endsWith("/view"));
      if (sent || Date.now() - start > 1500) {
        clearInterval(timer);
        location.replace(to);
      }
    }, 50);
    return () => clearInterval(timer);
  }, [to]);
  return null;
}
