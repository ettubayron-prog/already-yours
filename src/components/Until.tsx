"use client";

import type { ReactNode } from "react";
import { isPast, openingLabel } from "@/lib/dates";
import { useDay } from "./usePersonal";
import { useT } from "./Lang";

// children until the last day is over, then `after`. No deploy needed.
export default function Until({ date, after = null, children = null }: { date?: string; after?: ReactNode; children?: ReactNode }) {
  return isPast(date, useDay()) ? after : children;
}

// What a closed perk says about its planned date.
export function Opening({ date, className, onPage }: { date: string; className: string; onPage?: boolean }) {
  const { t, lang } = useT();
  return <span className={className}>{openingLabel(date, useDay(), onPage, t, lang)}</span>;
}
