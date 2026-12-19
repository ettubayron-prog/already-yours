import { PORTFOLIO_URL } from "@/lib/config";
import SuggestButton from "./SuggestButton";

export default function Footer() {
  return (
    <footer className="mt-10 space-y-3 border-t border-gray-300 px-4 py-6 text-sm">
      <SuggestButton />
      <p>Made by Bayron Cruz, BMCC student. Not affiliated with CUNY.</p>
      <a href={PORTFOLIO_URL} className="inline-flex min-h-11 items-center font-semibold text-blue-700 underline">
        Portfolio
      </a>
    </footer>
  );
}
