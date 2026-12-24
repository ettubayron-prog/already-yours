"use client";

import { useState } from "react";
import { PERKS } from "@/data/perks";
import { isSensitive } from "@/lib/needs";
import { read, toggleClaimed, parseClaimed, write } from "@/lib/personal";
import { useClaimedRaw } from "./usePersonal";

export default function ClaimedCheckbox({ id, name, compact }: { id: string; name: string; compact?: boolean }) {
  const checked = parseClaimed(useClaimedRaw()).includes(id);
  const [fresh, setFresh] = useState(false);
  // Counseling, crisis and emergency help: no stamp, only the plain check.
  const quiet = PERKS.some((p) => p.id === id && isSensitive(p));

  const ask = compact ? "Got it?" : "I got this";

  function toggle() {
    write("claimed", toggleClaimed(read("claimed"), id));
    setFresh(!checked);
  }

  return (
    <label className={`${fresh && checked && !quiet ? "just-got " : ""}flex min-h-11 cursor-pointer items-center gap-2 font-semibold ${compact ? "h-full w-full flex-col justify-center gap-1 text-sm" : ""}`}>
      <span className="relative flex size-7">
        <input type="checkbox" className="peer size-7 appearance-none rounded-md border-2 border-(--ink) bg-white checked:border-(--saved) checked:bg-(--saved)" checked={checked} onChange={toggle} />
        <svg aria-hidden viewBox="0 0 24 24" className="check pointer-events-none absolute inset-0 fill-none stroke-white">
          <path d="M5 13l4 4L19 7" pathLength="1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      {checked && !quiet ? (
        <span aria-hidden className={`stamp ${fresh ? "stamp-in" : ""}`}>Got it</span>
      ) : (
        <span aria-hidden>{checked ? "Got it" : ask}</span>
      )}
      <span className="sr-only">
        {ask} {name}
      </span>
    </label>
  );
}
