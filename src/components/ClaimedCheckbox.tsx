"use client";

import { useState } from "react";
import { read, toggleClaimed, parseClaimed, write } from "@/lib/personal";
import { useClaimedRaw } from "./usePersonal";

export default function ClaimedCheckbox({ id, name, compact }: { id: string; name: string; compact?: boolean }) {
  const checked = parseClaimed(useClaimedRaw()).includes(id);
  const [burst, setBurst] = useState(false);

  function toggle() {
    write("claimed", toggleClaimed(read("claimed"), id));
    // Confetti for the very first claim only.
    if (!checked && !read("celebrated")) {
      write("celebrated", "1");
      setBurst(true);
    }
  }

  return (
    <label className={`flex min-h-11 cursor-pointer items-center gap-2 font-semibold ${compact ? "w-14 shrink-0 flex-col justify-center gap-0 text-[11px] text-gray-700" : ""}`}>
      <span className="relative flex size-6">
        <input type="checkbox" className="peer size-6 appearance-none rounded-md border-2 border-gray-500 bg-white checked:border-green-700 checked:bg-green-700" checked={checked} onChange={toggle} />
        <svg aria-hidden viewBox="0 0 24 24" className="check pointer-events-none absolute inset-0 fill-none stroke-white">
          <path d="M5 13l4 4L19 7" pathLength="1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {burst && (
          <span aria-hidden className="confetti" onAnimationEnd={() => setBurst(false)}>
            {Array.from({ length: 10 }, (_, i) => (
              <i key={i} style={{ "--a": `${i * 36}deg` } as React.CSSProperties} />
            ))}
          </span>
        )}
      </span>
      <span aria-hidden={compact}>{compact ? "Claimed" : "Mark as claimed"}</span>
      {compact && <span className="sr-only">Mark {name} as claimed</span>}
    </label>
  );
}
