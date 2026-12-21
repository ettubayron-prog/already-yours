import Highlights from "@/components/Highlights";
import InstallTip from "@/components/InstallTip";
import PerkList from "@/components/PerkList";
import { PERKS } from "@/data/perks";
import { lastChecked, shortDate } from "@/lib/filter";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-2xl space-y-4 px-4 py-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold leading-tight">{PERKS.filter((p) => !p.closed).length} perks and discounts for CUNY students</h1>
        <p className="text-gray-700">Your CUNY ID unlocks a lot of these. Check what you&apos;re missing.</p>
        <p className="text-sm text-gray-700">Updated {shortDate(lastChecked(PERKS))}</p>
      </header>
      <Highlights />
      <InstallTip />
      <PerkList />
    </main>
  );
}
