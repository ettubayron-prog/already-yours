"use client";

import { useSyncExternalStore } from "react";
import { parseCollege, read, subscribe } from "@/lib/personal";

const useStored = (key: string) => useSyncExternalStore(subscribe, () => read(key), () => "");

export const useCollege = () => parseCollege(useStored("college"));
export const useClaimedRaw = () => useStored("claimed");
