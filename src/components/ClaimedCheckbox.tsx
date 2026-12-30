"use client";

import { useState } from "react";
import { PERKS } from "@/data/perks";
import { isSensitive } from "@/lib/needs";
import { read, toggleClaimed, parseClaimed, write } from "@/lib/personal";
import { useClaimedRaw } from "./usePersonal";
import { useT } from "./Lang";

export default function ClaimedCheckbox({ id, name, compact }: { id: string; name: string; compact?: boolean }) {
  const checked = parseClaimed(useClaimedRaw()).includes(id);
  const [fresh, setFresh] = useState(false);
  const { t } = useT();
  // Counseling, crisis and emergency help: no stamp, only the plain check.
  const quiet = PERKS.some((p) => p.id === id && isSensitive(p));

  const ask = t(compact ? "Got it?" : "I got this");

  function toggle() {
    write("claimed", toggleClaimed(read("claimed"), id));
    setFresh(!checked);
  }

  return (
    <label className={`${checked && !quiet ? (fresh ? "got just-got " : "got ") : ""}flex min-h-11 cursor-pointer items-center gap-2 font-semibold ${compact ? "h-full w-full flex-col justify-center gap-1 text-sm" : ""}`}>
      <span className="relative flex size-7">
        {/* The name is on the box itself, so it is not read a second time as loose text. */}
        <input type="checkbox" aria-label={`${ask} ${name}`} className="peer size-7 appearance-none rounded-md border-2 border-(--ink) bg-white checked:bg-(--ink)" checked={checked} onChange={toggle} />
        <svg aria-hidden viewBox="0 0 24 24" className="check pointer-events-none absolute inset-0 fill-none stroke-white">
          <path d="M5 13l4 4L19 7" pathLength="1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span aria-hidden="true">{checked ? t("Got it") : ask}</span>
    </label>
  );
}
