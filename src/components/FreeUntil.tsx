"use client";

import { useSyncExternalStore } from "react";
import { shortDate } from "@/lib/dates";
import { stillFree } from "@/lib/winter";
import { subscribeDay } from "./usePersonal";

// Empty in the static HTML, so "free" is only said on the days the source covers.
// withAfter: once the days are over, say that no later price is known.
export default function FreeUntil({ date, className, withAfter }: { date: string; className: string; withAfter?: boolean }) {
  const state = useSyncExternalStore(subscribeDay, () => (stillFree(date, new Date()) ? "free" : "after"), () => "");
  const day = `${shortDate(date)}, ${date.slice(0, 4)}`;
  if (state === "free") return <span className={className}>Free if you apply by {day}</span>;
  if (state === "after" && withAfter) return <span className={className}>We have no price for applications after {day}. Check the official page first.</span>;
  return null;
}
