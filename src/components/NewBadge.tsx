"use client";

import { isNew } from "@/lib/filter";
import type { Perk } from "@/lib/types";
import { useToday } from "./usePersonal";

export default function NewBadge({ perk }: { perk: Perk }) {
  if (!isNew(perk, useToday())) return null;
  return <span className="ml-2 inline-block rounded bg-(--marigold) px-2 align-middle text-sm font-bold">New</span>;
}
