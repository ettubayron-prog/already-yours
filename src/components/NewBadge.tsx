"use client";

import { isNew } from "@/lib/filter";
import type { Perk } from "@/lib/types";
import { useToday } from "./usePersonal";
import { useT } from "./Lang";

export default function NewBadge({ perk }: { perk: Perk }) {
  const { t } = useT();
  if (!isNew(perk, useToday())) return null;
  // A plain space, not a margin: it collapses when the badge wraps, so the badge lines up with the name.
  return (
    <>
      {" "}
      <span className="inline-block rounded-full bg-(--ink) px-2 align-middle text-xs font-semibold text-white">{t("New")}</span>
    </>
  );
}
