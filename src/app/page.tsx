import type { Metadata } from "next";
import Link from "next/link";
import InstallTip from "@/components/InstallTip";
import PerkList from "@/components/PerkList";
import { COLLEGES } from "@/data/colleges";
import { PERKS } from "@/data/perks";
import { lastChecked, shortDate } from "@/lib/filter";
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
    <main className="page space-y-5">
      <header className="space-y-2">
        <h1 className="promise">
          <s className="was">${yearlyTotal(three)} a year.</s> $0 with your CUNY ID.
        </h1>
        <p>
          That&apos;s the normal price of {new Intl.ListFormat("en-US").format(three.map((p) => p.name))}. There&apos;s more free and cheaper stuff below.
        </p>
        <p className="muted">Every perk links to an official page. Latest check: {shortDate(lastChecked(PERKS))}.</p>
      </header>
      <PerkList />
      <InstallTip />
      <nav aria-labelledby="by-college">
        <h2 id="by-college" className="section-title">Perks by college</h2>
        <ul className="grid grid-cols-2 gap-x-4 sm:grid-cols-4">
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
