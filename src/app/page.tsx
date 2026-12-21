import Headline from "@/components/Headline";
import Highlights from "@/components/Highlights";
import NewThisMonth from "@/components/NewThisMonth";
import InstallTip from "@/components/InstallTip";
import PerkList from "@/components/PerkList";
import { PERKS } from "@/data/perks";
import { lastChecked, shortDate } from "@/lib/filter";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-2xl space-y-4 px-4 py-6">
      <header className="space-y-1">
        <Headline />
        <p className="text-gray-700">Your CUNY ID already pays for these.</p>
        <p className="text-sm text-gray-700">Updated {shortDate(lastChecked(PERKS))}</p>
      </header>
      <PerkList>
        <Highlights />
        <NewThisMonth />
        <InstallTip />
      </PerkList>
    </main>
  );
}
