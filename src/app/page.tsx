import type { Metadata } from "next";
import Link from "next/link";
import InstallTip from "@/components/InstallTip";
import PerkList from "@/components/PerkList";
import { COLLEGES } from "@/data/colleges";
import { PERKS } from "@/data/perks";
import { checkedSince, shortDate } from "@/lib/filter";
import { firstThree } from "@/lib/needs";
import { available, yearlyTotal } from "@/lib/personal";

export const metadata: Metadata = {
  title: "CUNY student perks and discounts | Already Yours",
  description: `${available(PERKS, "").length} perks and discounts for CUNY students: software, food, transit, museums and more. Find yours by college.`,
  alternates: { canonical: "/" },
};

export default function Home() {
  const three = firstThree(PERKS);
  return (
    <main className="page">
      <PerkList>
        <h1 className="promise">
          <span><s className="was">${yearlyTotal(three)} a year.</s></span> <span>$0 with your CUNY ID.</span>
        </h1>
        <p className="lede">The normal price of {new Intl.ListFormat("en-US").format(three.map((p) => p.name))}.</p>
      </PerkList>
      <InstallTip />
      <p className="muted mt-10 text-center text-sm">Every perk links to an official page. Every perk checked since {shortDate(checkedSince(PERKS))}.</p>
      <nav aria-labelledby="by-college" className="block text-center">
        <h2 id="by-college" className="section-title mb-4">Perks by college</h2>
        <ul className="column grid grid-cols-2 gap-x-4 sm:grid-cols-4">
          {COLLEGES.map((c) => (
            <li key={c.id}>
              <Link href={`/college/${c.id}`} className="link">
                {c.short}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
