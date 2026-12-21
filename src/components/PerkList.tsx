"use client";

import { track } from "@vercel/analytics";
import { useEffect, useRef, useState } from "react";
import { COLLEGES } from "@/data/colleges";
import { PERKS } from "@/data/perks";
import { filterPerks, sortPerks } from "@/lib/filter";
import { CATEGORIES, type Category } from "@/lib/types";
import { STYLE } from "./categories";
import PerkCard from "./PerkCard";
import { useCollege } from "./usePersonal";
import { cleanQuery, write } from "@/lib/personal";
import SuggestButton from "./SuggestButton";

const SORTED = sortPerks(PERKS);
const control = "min-h-11 w-full rounded-lg border-2 border-gray-500 bg-white px-3 text-base";

// children: the highlights under the search box, hidden while searching so results stay on screen.
export default function PerkList({ children }: { children?: React.ReactNode }) {
  const [text, setText] = useState("");
  const [category, setCategory] = useState<Category | "">("");
  const [clearing, setClearing] = useState(false);
  const search = useRef<HTMLInputElement>(null);
  function done() {
    setText("");
    setClearing(false);
  }
  function clear() {
    search.current?.focus();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) done();
    else setClearing(true);
  }
  const choice = useCollege();
  const college = choice === "all" ? "" : choice;
  const matches = filterPerks(SORTED, { text, category, college });
  const query = matches.length === 0 ? cleanQuery(text) : "";
  // Wait for typing to stop, so one search is one event.
  useEffect(() => {
    if (!query) return;
    const timer = setTimeout(() => track("search_no_results", { query }), 1000);
    return () => clearTimeout(timer);
  }, [query]);
  const results = matches.filter((p) => !p.closed);
  const closed = matches.filter((p) => p.closed);

  return (
    <section className="space-y-3">
      <div className="relative">
        <input
          ref={search}
          type="search"
          aria-label="Search perks"
          placeholder="Search perks"
          value={text}
          onChange={(e) => {
            setClearing(false);
            setText(e.target.value);
          }}
          onAnimationEnd={done}
          className={`${control} pr-12 [&::-webkit-search-cancel-button]:appearance-none ${clearing ? "blur-away" : ""}`}
        />
        {text && (
          <button type="button" aria-label="Clear search" onClick={clear} className="absolute inset-y-0 right-0 w-11 text-2xl text-gray-700">
            ×
          </button>
        )}
      </div>
      {!text.trim() && children}
      <div role="group" aria-label="Category" className="-mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
        {(["", ...CATEGORIES] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={category === c}
            onClick={() => setCategory(c)}
            className={`min-h-11 shrink-0 rounded-full border-2 px-3 text-sm font-semibold ${category === c ? "border-blue-700 bg-blue-700 text-white" : `border-transparent ${c ? STYLE[c].color : "bg-gray-100"}`}`}
          >
            {c || "All"}
          </button>
        ))}
      </div>
      <select aria-label="College" value={college} onChange={(e) => write("college", e.target.value || "all")} className={control}>
        <option value="">All colleges</option>
        {COLLEGES.map((c) => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>
      <p aria-live="polite" className="font-semibold">
        {results.length} {results.length === 1 ? "perk" : "perks"}
      </p>
      {matches.length === 0 ? (
        <div className="space-y-3">
          <p className="font-semibold">{text.trim() ? `Nothing for '${text.trim()}' yet` : "Nothing here yet"}</p>
          <ul className="space-y-2">
            {PERKS.filter((p) => p.featured).map((p) => (
              <PerkCard key={p.id} perk={p} />
            ))}
          </ul>
          <SuggestButton label="Suggest it" />
        </div>
      ) : (
        <ul className="space-y-2">
          {results.map((p) => (
            <PerkCard key={p.id} perk={p} claimable />
          ))}
        </ul>
      )}
      {closed.length > 0 && (
        <details>
          <summary className="min-h-11 cursor-pointer content-center font-semibold">Coming back soon ({closed.length})</summary>
          <ul className="space-y-2">
            {closed.map((p) => (
              <PerkCard key={p.id} perk={p} claimable />
            ))}
          </ul>
        </details>
      )}
    </section>
  );
}
