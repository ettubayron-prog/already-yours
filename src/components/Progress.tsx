"use client";

import { PERKS } from "@/data/perks";
import { collegeLabel, parseClaimed, progress } from "@/lib/personal";
import { useClaimedRaw, useCollege } from "./usePersonal";

export default function Progress() {
  const college = useCollege();
  const { done, total } = progress(PERKS, college, parseClaimed(useClaimedRaw()));
  const text = `You've claimed ${done} of ${total} perks for ${collegeLabel(college)}`;
  return (
    // Height is reserved so the first claim does not push the page down.
    <div className="min-h-13 space-y-1">
      {done > 0 && (
        <>
          <p className="font-semibold">{text}</p>
          <progress aria-label={text} value={done} max={total} className="h-3 w-full accent-green-700" />
        </>
      )}
    </div>
  );
}
