"use client";

import { useSyncExternalStore } from "react";
import { nyDay } from "@/lib/dates";
import { showWinter, winterNotice } from "@/lib/winter";
import { subscribeDay } from "./usePersonal";
import { useT } from "./Lang";

// Empty in the static HTML, so the date is the visitor's, not the build's.
export default function WinterNotice({ extra }: { extra?: string }) {
  const { t, lang } = useT();
  const text = useSyncExternalStore(subscribeDay, () => (showWinter(new Date()) ? winterNotice(nyDay(new Date()), t, lang) : ""), () => "");
  if (!text) return null;
  return (
    <div className="space-y-1 rounded-xl border border-(--ink) p-3 font-semibold">
      <p>{text}</p>
      {extra && <p>{t(extra)}</p>}
    </div>
  );
}
