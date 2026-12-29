"use client";

import { useSyncExternalStore } from "react";
import { shortDate } from "@/lib/filter";
import { subscribe } from "@/lib/personal";
import { stillFree } from "@/lib/winter";

// Empty in the static HTML, so "free" is only said on the days the source covers.
export default function FreeUntil({ date, className }: { date: string; className: string }) {
  if (!useSyncExternalStore(subscribe, () => stillFree(date, new Date()), () => false)) return null;
  return (
    <span className={className}>
      Free if you apply by {shortDate(date)}, {date.slice(0, 4)}
    </span>
  );
}
