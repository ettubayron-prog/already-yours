"use client";

import { read, toggleClaimed, parseClaimed, write } from "@/lib/personal";
import { useClaimedRaw } from "./usePersonal";

export default function ClaimedCheckbox({ id, name, compact }: { id: string; name: string; compact?: boolean }) {
  const checked = parseClaimed(useClaimedRaw()).includes(id);
  return (
    <label className={`flex min-h-11 cursor-pointer items-center gap-2 font-semibold ${compact ? "w-14 shrink-0 flex-col justify-center gap-0 text-[11px] text-gray-700" : ""}`}>
      <input type="checkbox" className="size-6 accent-green-700" checked={checked} onChange={() => write("claimed", toggleClaimed(read("claimed"), id))} />
      <span aria-hidden={compact}>{compact ? "Claimed" : "Mark as claimed"}</span>
      {compact && <span className="sr-only">Mark {name} as claimed</span>}
    </label>
  );
}
