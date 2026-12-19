import PerkList from "@/components/PerkList";
import SuggestButton from "@/components/SuggestButton";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-6">
      <header className="mb-4 space-y-2">
        <h1 className="text-2xl font-bold">CUNY Perks</h1>
        <p>Free and discounted perks for CUNY students, in one place.</p>
        <SuggestButton />
      </header>
      <PerkList />
    </main>
  );
}
