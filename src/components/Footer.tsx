import { PORTFOLIO_URL, REPO_URL } from "@/lib/config";
import SuggestButton from "./SuggestButton";

const link = "inline-flex min-h-11 items-center font-semibold text-blue-700 underline";

export default function Footer() {
  return (
    <footer className="mt-10 space-y-3 border-t border-gray-300 px-4 py-6 text-sm">
      <SuggestButton />
      <p>Built by Bayron Cruz, a BMCC student. Not affiliated with CUNY.</p>
      <p className="flex gap-4">
        <a href={PORTFOLIO_URL} className={link}>bayroncruz.vercel.app</a>
        <a href={REPO_URL} className={link}>GitHub</a>
      </p>
    </footer>
  );
}
