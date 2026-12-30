"use client";

import { startTransition, useState } from "react";
import { byCategory, shownCount } from "@/lib/needs";
import type { Category, Perk } from "@/lib/types";
import PerkCard from "./PerkCard";
import { useT } from "./Lang";

// Extra tickets stay in the page (hidden), so their links are still in the static HTML.
export default function GroupedPerks({ perks }: { perks: Perk[] }) {
  const [open, setOpen] = useState<Category[]>([]);
  const { t } = useT();
  return (
    <>
      {byCategory(perks).map(({ category, perks: group }) => {
        const all = open.includes(category);
        return (
          <section key={category} className="space-y-3">
            <h3 className="group-title">
              {t(category)} <span className="count">({group.length})</span>
            </h3>
            <ul className="tickets">
              {group.map((p, i) => (
                <PerkCard key={p.id} perk={p} morph={p.category === category} hidden={!all && i >= shownCount(group.length)} />
              ))}
            </ul>
            {group.length > shownCount(group.length) && (
              <button type="button" className="btn-text" aria-expanded={all} onClick={() => startTransition(() => setOpen(all ? open.filter((c) => c !== category) : [...open, category]))}>
                {all ? t("Show fewer") : t("Show all {n}", { n: group.length })}
                <span className="sr-only"> {t("in {category}", { category: t(category) })}</span>
              </button>
            )}
          </section>
        );
      })}
    </>
  );
}
