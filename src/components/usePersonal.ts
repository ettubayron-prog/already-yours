"use client";

import { useSyncExternalStore } from "react";
import { parseCollege, read, subscribe } from "@/lib/personal";

const useStored = (key: string) => useSyncExternalStore(subscribe, () => read(key), () => "");

export const useCollege = () => parseCollege(useStored("college"));
export const useClaimedRaw = () => useStored("claimed");

// Empty in the static HTML, so "New" is judged on the visitor's day, not the build day.
export const useToday = () => useSyncExternalStore(subscribe, () => new Date().toISOString().slice(0, 10), () => "");
