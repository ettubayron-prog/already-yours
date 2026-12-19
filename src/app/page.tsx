import InstallTip from "@/components/InstallTip";
import PerkList from "@/components/PerkList";
import { PERKS } from "@/data/perks";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-2xl space-y-4 px-4 py-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold leading-tight">{PERKS.length} free things you get as a CUNY student</h1>
        <p className="text-gray-700">Verified. Updated monthly.</p>
      </header>
      <InstallTip />
      <PerkList />
    </main>
  );
}
