import Link from "next/link";
import type { Perk } from "@/lib/types";
import { STYLE } from "./categories";

const COST: Record<Perk["cost"], [label: string, style: string]> = {
  free: ["Free", "bg-green-700 text-white"],
  paid: ["Paid", "bg-blue-800 text-white"],
  grant: ["Grant", "bg-purple-800 text-white"],
  discount: ["Discount", "border border-gray-500 text-gray-800"],
};

export default function PerkCard({ perk }: { perk: Perk }) {
  const { icon, color } = STYLE[perk.category];
  return (
    <li>
      <Link href={`/perks/${perk.id}`} className="flex min-h-11 items-center gap-3 rounded-xl border border-gray-300 p-3">
        <span aria-hidden className={`flex size-12 shrink-0 items-center justify-center rounded-lg text-2xl ${color}`}>
          {icon}
        </span>
        <span className="min-w-0">
          <span className="sr-only">{perk.category}: </span>
          <span className="block font-bold leading-tight">{perk.name}</span>
          <span className="block text-sm text-gray-700">{perk.blurb}</span>
          <span className="mt-1 flex flex-wrap gap-1 text-xs font-semibold">
            <span className={`rounded px-2 ${COST[perk.cost][1]}`}>{COST[perk.cost][0]}</span>
            {perk.tag && <span className="rounded bg-gray-100 px-2 text-gray-800">{perk.tag}</span>}
          </span>
        </span>
      </Link>
    </li>
  );
}
