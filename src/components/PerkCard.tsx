import Link from "next/link";
import { COLLEGES } from "@/data/colleges";
import type { Perk } from "@/lib/types";

export function collegeNames(p: Perk): string {
  if (p.colleges === "all") return "All CUNY";
  return p.colleges.map((id) => COLLEGES.find((c) => c.id === id)?.name ?? id).join(", ");
}

export function OpenTag() {
  return <p className="mt-2 inline-block rounded border border-blue-700 px-2 py-1 text-sm font-semibold text-blue-700">Open to all NYC</p>;
}

export default function PerkCard({ perk }: { perk: Perk }) {
  return (
    <li className="rounded-lg border border-gray-400 p-4">
      <p className="text-sm font-semibold text-blue-700">{perk.category}</p>
      <h2 className="text-lg font-bold">{perk.name}</h2>
      <p className="mt-1">{perk.summary}</p>
      {perk.openToAll ? <OpenTag /> : <p className="mt-2 text-sm">Colleges: {collegeNames(perk)}</p>}
      {perk.eligibility && <p className="mt-1 text-sm">Eligibility: {perk.eligibility}</p>}
      {perk.expires && <p className="mt-1 text-sm font-semibold">Expires {perk.expires}</p>}
      <Link href={`/perks/${perk.id}`} className="mt-2 inline-flex min-h-11 items-center font-semibold text-blue-700 underline">
        Details
      </Link>
    </li>
  );
}
