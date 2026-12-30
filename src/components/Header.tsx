"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localePath, otherLangPath, type Lang } from "@/lib/i18n";

// The switch stays on the same page, with the same search. The choice is remembered for the next visit.
function choose(e: React.MouseEvent<HTMLAnchorElement>, lang: Lang) {
  try {
    localStorage.setItem("lang", lang);
  } catch {}
  e.currentTarget.href = e.currentTarget.pathname + window.location.search;
}

// Original wordmark: a small ticket with a tear line.
export default function Header() {
  const path = usePathname();
  const lang: Lang = /^\/es(\/|$)/.test(path) ? "es" : "en";
  const other: Lang = lang === "es" ? "en" : "es";
  return (
    <header className="topbar">
      <div className="flex items-center justify-between gap-4">
        <Link href={localePath(lang, "/")} className="wordmark">
          <svg aria-hidden viewBox="0 0 32 22" width="32" height="22">
            <path fill="var(--marigold)" d="M3 0h26a3 3 0 0 1 3 3v4a4 4 0 0 0 0 8v4a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3v-4a4 4 0 0 0 0-8V3a3 3 0 0 1 3-3Z" />
            <path stroke="var(--ink)" strokeWidth="2" strokeDasharray="2.5 2.5" d="M22 2v18" />
          </svg>
          Already Yours
        </Link>
        {/* A plain link: a full load gets the page in the other language. */}
        <a href={otherLangPath(path)} lang={other} hrefLang={other} className="link min-h-11 content-center" onClick={(e) => choose(e, other)}>
          {other === "es" ? "Español" : "English"}
        </a>
      </div>
    </header>
  );
}
