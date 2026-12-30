"use client";

import { COLLEGES, type CollegeId } from "@/data/colleges";
import { PERKS } from "@/data/perks";
import { collegeMeta, collegePerks } from "@/lib/college";
import { current } from "@/lib/dates";
import BoxHint from "./BoxHint";
import GroupedPerks from "./GroupedPerks";
import PerkCard from "./PerkCard";
import { useDay } from "./usePersonal";

// In the browser, so an offer that ended drops out of the list and the counts.
export default function CollegeLists({ id }: { id: CollegeId }) {
  const perks = current(PERKS, useDay());
  const { short } = COLLEGES.find((c) => c.id === id)!;
  const { h1 } = collegeMeta(perks, id);
  const { own, cuny } = collegePerks(perks, id);
  return (
    <>
      <div>
        <h1 className="page-title">{h1}</h1>
        <BoxHint list />
      </div>
      {own.length ? (
        <section className="space-y-2">
          <h2 className="section-title">
            {short} perks <span className="count">({own.length})</span>
          </h2>
          <ul className="tickets">
            {own.map((p) => (
              <PerkCard key={p.id} perk={p} morph />
            ))}
          </ul>
        </section>
      ) : (
        <p>We have no {short}-only perks listed yet. These are the CUNY-wide ones.</p>
      )}
      <section className="space-y-5">
        <h2 className="section-title">
          CUNY-wide perks <span className="count">({cuny.length})</span>
        </h2>
        <GroupedPerks perks={cuny} />
      </section>
    </>
  );
}
