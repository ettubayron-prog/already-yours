"use client";

import { PERKS } from "@/data/perks";
import { moreLikeThis } from "@/lib/personal";
import PerkCard from "./PerkCard";
import { useCollege } from "./usePersonal";

export default function MoreLikeThis({ id }: { id: string }) {
  const college = useCollege();
  const perk = PERKS.find((p) => p.id === id);
  const more = perk ? moreLikeThis(PERKS, perk, college) : [];
  if (!more.length) return null;
  return (
    <section className="space-y-2">
      <h2 className="section-title">More like this</h2>
      <ul className="tickets">
        {more.map((p) => (
          <PerkCard key={p.id} perk={p} />
        ))}
      </ul>
    </section>
  );
}
