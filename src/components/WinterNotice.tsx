"use client";

import { useSyncExternalStore } from "react";
import { subscribe } from "@/lib/personal";
import { showWinter, WINTER_NOTICE } from "@/lib/winter";

// Empty in the static HTML, so the date is the visitor's, not the build's.
export default function WinterNotice({ extra }: { extra?: string }) {
  if (!useSyncExternalStore(subscribe, () => showWinter(new Date()), () => false)) return null;
  return (
    <div className="space-y-1 rounded-xl border border-(--ink) p-3 font-semibold">
      <p>{WINTER_NOTICE}</p>
      {extra && <p>{extra}</p>}
    </div>
  );
}
