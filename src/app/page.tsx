import type { Metadata } from "next";
import Link from "next/link";
import Headline from "@/components/Headline";
import Highlights from "@/components/Highlights";
import NewThisMonth from "@/components/NewThisMonth";
import InstallTip from "@/components/InstallTip";
import PerkList from "@/components/PerkList";
import { COLLEGES } from "@/data/colleges";
import { PERKS } from "@/data/perks";
import { lastChecked, shortDate } from "@/lib/filter";
import { available } from "@/lib/personal";

export const metadata: Metadata = {
  title: "CUNY student perks and discounts | CUNY Perks",
  description: `${available(PERKS, "").length} perks and discounts for CUNY students: software, food, transit, museums and more. Find yours by college.`,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-2xl space-y-4 px-4 py-6">
      <header className="space-y-1">
        <Headline />
        <p className="text-gray-700">Your CUNY ID unlocks a lot of these. Check what you&apos;re missing.</p>
        <p className="text-sm text-gray-700">Updated {shortDate(lastChecked(PERKS))}</p>
      </header>
      <PerkList>
        <Highlights />
        <NewThisMonth />
        <InstallTip />
      </PerkList>
      <nav aria-labelledby="by-college">
        <h2 id="by-college" className="font-bold">Perks by college</h2>
        <ul className="grid grid-cols-2 gap-x-4">
          {COLLEGES.map((c) => (
            <li key={c.id}>
              <Link href={`/college/${c.id}`} className="inline-flex min-h-11 items-center text-blue-700 underline">
                {c.short}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
