import { PORTFOLIO_URL, REPO_URL } from "@/lib/config";
import SuggestButton from "./SuggestButton";

const link = "link";

export default function Footer() {
  return (
    <footer className="mt-16 flex flex-col items-center gap-3 bg-(--gray) px-5 py-10 text-center text-sm text-(--muted)">
      <SuggestButton />
      <p>Built by Bayron Cruz, a BMCC student. Not affiliated with CUNY. No sponsors.</p>
      <p className="flex gap-4">
        <a href={PORTFOLIO_URL} className={link}>bayroncruz.vercel.app</a>
        <a href={REPO_URL} className={link}>GitHub</a>
      </p>
    </footer>
  );
}
