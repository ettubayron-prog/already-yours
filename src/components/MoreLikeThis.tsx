"use client";

import { PERKS } from "@/data/perks";
import { current } from "@/lib/dates";
import { moreLikeThis } from "@/lib/personal";
import PerkCard from "./PerkCard";
import { useCollege, useDay } from "./usePersonal";
import { useT } from "./Lang";

export default function MoreLikeThis({ id }: { id: string }) {
  const college = useCollege();
  const today = useDay();
  const { t } = useT();
  const perk = PERKS.find((p) => p.id === id);
  const more = perk ? moreLikeThis(current(PERKS, today), perk, college) : [];
  if (!more.length) return null;
  return (
    <section className="space-y-2">
      <h2 className="section-title">{t("More like this")}</h2>
      <ul className="tickets">
        {more.map((p) => (
          <PerkCard key={p.id} perk={p} />
        ))}
      </ul>
    </section>
  );
}
