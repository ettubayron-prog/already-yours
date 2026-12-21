"use client";

import { PERKS } from "@/data/perks";
import { isNew } from "@/lib/filter";
import { available } from "@/lib/personal";
import PerkCard from "./PerkCard";
import { useCollege, useToday } from "./usePersonal";

export default function NewThisMonth() {
  const today = useToday();
  const fresh = available(PERKS, useCollege()).filter((p) => isNew(p, today));
  if (!fresh.length) return null;
  return (
    <section className="space-y-2">
      <h2 className="text-lg font-bold">New this month</h2>
      <ul className="space-y-2">
        {fresh.map((p) => (
          <PerkCard key={p.id} perk={p} />
        ))}
      </ul>
    </section>
  );
}
