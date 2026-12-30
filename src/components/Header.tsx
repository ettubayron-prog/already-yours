import Link from "next/link";

// Original wordmark: a small ticket with a tear line.
export default function Header() {
  return (
    <header className="topbar">
      <div>
        <Link href="/" className="wordmark">
          <svg aria-hidden viewBox="0 0 32 22" width="32" height="22">
            <path fill="var(--marigold)" d="M3 0h26a3 3 0 0 1 3 3v4a4 4 0 0 0 0 8v4a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3v-4a4 4 0 0 0 0-8V3a3 3 0 0 1 3-3Z" />
            <path stroke="var(--ink)" strokeWidth="2" strokeDasharray="2.5 2.5" d="M22 2v18" />
          </svg>
          Already Yours
        </Link>
      </div>
    </header>
  );
}
