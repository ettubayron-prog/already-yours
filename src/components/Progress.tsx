"use client";

import { PERKS } from "@/data/perks";
import { collegeLabel, parseClaimed, progress, savingsText, unlockedUsd, type Choice } from "@/lib/personal";
import { useCountUp } from "./useCountUp";
import { useClaimedRaw, useCollege } from "./usePersonal";

export default function Progress() {
  const college = useCollege();
  const claimed = parseClaimed(useClaimedRaw());
  // Nothing until a college is chosen ("all" means skipped).
  return college ? <Meter college={college} claimed={claimed} /> : null;
}

function Meter({ college, claimed }: { college: Choice; claimed: string[] }) {
  const { done, total } = progress(PERKS, college, claimed);
  const usd = unlockedUsd(PERKS, claimed);
  const count = useCountUp(done);
  const perYear = useCountUp(usd.perYear);
  const once = useCountUp(usd.once);
  const text = `You've claimed ${done} of ${total} perks for ${collegeLabel(college)}`;
  return (
    <div className="space-y-1">
      <p className="font-semibold">
        You&apos;ve claimed {count} of {total} perks for {collegeLabel(college)}
      </p>
      <div role="progressbar" aria-label={text} aria-valuenow={done} aria-valuemin={0} aria-valuemax={total} className="meter">
        <div style={{ transform: `scaleX(${total ? done / total : 0})` }} />
      </div>
      <p className="saved">{savingsText({ perYear, once })}</p>
    </div>
  );
}
