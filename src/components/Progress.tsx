"use client";

import { PERKS } from "@/data/perks";
import { collegeLabel, parseClaimed, progress, unlockedUsd } from "@/lib/personal";
import { useClaimedRaw, useCollege } from "./usePersonal";

export default function Progress() {
  const college = useCollege();
  const claimed = parseClaimed(useClaimedRaw());
  const { done, total } = progress(PERKS, college, claimed);
  const usd = unlockedUsd(PERKS, claimed);
  // Nothing until a college is chosen ("all" means skipped).
  if (!college) return null;
  const text = `You've claimed ${done} of ${total} perks for ${collegeLabel(college)}`;
  return (
    <div className="space-y-1">
      <p className="font-semibold">{text}</p>
      <progress aria-label={text} value={done} max={total} className="block h-3 w-full appearance-none overflow-hidden rounded-full bg-gray-200 [&::-moz-progress-bar]:bg-green-700 [&::-webkit-progress-bar]:bg-gray-200 [&::-webkit-progress-value]:bg-green-700" />
      {/* One line kept for the total, so the first claim does not push the page down. */}
      <p className="min-h-6 font-semibold text-green-800">{usd > 0 && `You've unlocked about $${usd} in perks`}</p>
    </div>
  );
}
