"use client";

import { useSyncExternalStore } from "react";
import { shortDate } from "@/lib/dates";
import { stillFree } from "@/lib/winter";
import { subscribeDay } from "./usePersonal";
import { useT } from "./Lang";

// Empty in the static HTML, so "free" is only said on the days the source covers.
// withAfter: once the days are over, say that no later price is known.
export default function FreeUntil({ date, className, withAfter }: { date: string; className: string; withAfter?: boolean }) {
  const state = useSyncExternalStore(subscribeDay, () => (stillFree(date, new Date()) ? "free" : "after"), () => "");
  const { t, lang } = useT();
  const day = `${shortDate(date, lang)}, ${date.slice(0, 4)}`;
  if (state === "free") return <span className={className}>{t("Free if you apply by {day}", { day })}</span>;
  if (state === "after" && withAfter) return <span className={className}>{t("We have no price for applications after {day}. Check the official page first.", { day })}</span>;
  return null;
}
