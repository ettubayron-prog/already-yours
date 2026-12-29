"use client";

import { useSyncExternalStore } from "react";
import { nyDay } from "@/lib/dates";
import { parseCollege, read, subscribe } from "@/lib/personal";

const useStored = (key: string) => useSyncExternalStore(subscribe, () => read(key), () => "");

export const useCollege = () => parseCollege(useStored("college"));
export const useClaimedRaw = () => useStored("claimed");

// Also looks again when the page comes back into view: an installed app can stay open for days.
export const subscribeDay = (f: () => void) => {
  const off = subscribe(f);
  document.addEventListener("visibilitychange", f);
  return () => {
    off();
    document.removeEventListener("visibilitychange", f);
  };
};

// The New York day. Empty in the static HTML, so "New" is judged on the visitor's day, not the build's.
export const useToday = () => useSyncExternalStore(subscribeDay, () => nyDay(new Date()), () => "");
// For hiding what ended: the static HTML uses the build day, then the visitor's takes over.
export const useDay = () => useToday() || process.env.BUILD_DAY || "";
