"use client";

import { PERKS } from "@/data/perks";
import { collegeLabel, parseClaimed, progress, unlockedUsd } from "@/lib/personal";
import { useClaimedRaw, useCollege } from "./usePersonal";

export default function Progress() {
  const college = useCollege();
  const claimed = parseClaimed(useClaimedRaw());
  const { done, total } = progress(PERKS, college, claimed);
  const usd = unlockedUsd(PERKS, claimed);
  const text = `You've claimed ${done} of ${total} perks for ${collegeLabel(college)}`;
  return (
    // Height is reserved so the first claim does not push the page down.
    <div className="min-h-20 space-y-1">
      {done > 0 && (
        <>
          <p className="font-semibold">{text}</p>
          <progress aria-label={text} value={done} max={total} className="h-3 w-full accent-green-700" />
          {usd > 0 && <p className="font-semibold text-green-800">You&apos;ve unlocked about ${usd} in perks</p>}
        </>
      )}
    </div>
  );
}
