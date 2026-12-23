"use client";

import { startTransition, useState } from "react";
import { byCategory, groupName, shownCount } from "@/lib/needs";
import type { Category, Perk } from "@/lib/types";
import PerkCard from "./PerkCard";

// Extra tickets stay in the page (hidden), so their links are still in the static HTML.
export default function GroupedPerks({ perks }: { perks: Perk[] }) {
  const [open, setOpen] = useState<Category[]>([]);
  return (
    <>
      {byCategory(perks).map(({ category, perks: group }) => {
        const all = open.includes(category);
        return (
          <section key={category} className="space-y-2">
            <h3 className="group-title">
              {groupName(category)} <span className="count">({group.length})</span>
            </h3>
            <ul className="tickets">
              {group.map((p, i) => (
                <PerkCard key={p.id} perk={p} morph hidden={!all && i >= shownCount(group.length)} />
              ))}
            </ul>
            {group.length > shownCount(group.length) && (
              <button type="button" className="btn-text" aria-expanded={all} onClick={() => startTransition(() => setOpen(all ? open.filter((c) => c !== category) : [...open, category]))}>
                {all ? "Show fewer" : `Show all ${group.length}`}
                <span className="sr-only"> in {groupName(category)}</span>
              </button>
            )}
          </section>
        );
      })}
    </>
  );
}
