import Link from "next/link";
import type { Perk } from "@/lib/types";
import { STYLE } from "./categories";
import ClaimedCheckbox from "./ClaimedCheckbox";
import NewBadge from "./NewBadge";

const COST: Record<Perk["cost"], [label: string, style: string]> = {
  free: ["Free", "bg-green-700 text-white"],
  paid: ["Paid", "bg-blue-800 text-white"],
  grant: ["Grant", "bg-purple-800 text-white"],
  discount: ["Discount", "border border-gray-500 text-gray-800"],
};

// big: the featured cards at the top of the home page.
export default function PerkCard({ perk, big, claimable }: { perk: Perk; big?: boolean; claimable?: boolean }) {
  const { color } = STYLE[perk.category];
  const [label, style] = COST[perk.cost];
  return (
    <li className="flex items-stretch gap-1">
      <Link href={`/perks/${perk.id}`} className={`flex min-w-0 flex-1 min-h-16 items-center gap-3 rounded-2xl border-2 p-3 ${big ? `${color} border-transparent` : "border-gray-300"}`}>
        <span aria-hidden className={`flex shrink-0 items-center justify-center rounded-xl ${big ? "size-14 bg-white text-3xl" : `size-12 text-2xl ${color}`}`}>
          {perk.emoji}
        </span>
        <span className="min-w-0 flex-1">
          <span className="sr-only">{perk.category}: </span>
          {big && (
            <span className="block text-3xl font-extrabold leading-tight">
              {perk.price && (
                <>
                  <span className="sr-only">Normally </span>
                  <s className="mr-2 text-xl font-semibold opacity-80 sm:block">{perk.price}</s>
                  <span className="sr-only">, now </span>
                </>
              )}
              {perk.value}
            </span>
          )}
          <span className={`block leading-tight ${big ? "font-bold" : "text-xl font-extrabold"}`}>
            {perk.name}
            <NewBadge perk={perk} />
          </span>
          <span className={`block text-sm ${big ? "" : "text-gray-700"}`}>{perk.blurb}</span>
          <span className="mt-1 flex flex-wrap gap-1 text-xs font-semibold empty:hidden">
            {!big && <span className={`rounded px-2 ${style}`}>{perk.value}</span>}
            {/* "Free loan" already says Free; "$20/hr" still needs Paid. */}
            {(big ? label !== perk.value : !perk.value.startsWith(label)) && <span className={`rounded px-2 ${big ? style : "border border-gray-300 text-gray-800"}`}>{label}</span>}
            {!big && perk.price && <span className="rounded bg-green-100 px-2 text-green-900">Save {perk.price}</span>}
            {perk.tag && <span className="rounded bg-gray-100 px-2 text-gray-800">{perk.tag}</span>}
          </span>
        </span>
      </Link>
      {claimable && <ClaimedCheckbox id={perk.id} name={perk.name} compact />}
    </li>
  );
}
