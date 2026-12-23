"use client";

import { track } from "@vercel/analytics";
import { startTransition, useDeferredValue, useEffect, useRef, useState } from "react";
import { PERKS } from "@/data/perks";
import { filterPerks, sortPerks } from "@/lib/filter";
import { NEEDS, topPicks, type NeedId } from "@/lib/needs";
import { available, cleanQuery } from "@/lib/personal";
import CollegePrompt from "./CollegePrompt";
import GroupedPerks from "./GroupedPerks";
import PerkCard from "./PerkCard";
import Progress from "./Progress";
import SuggestButton from "./SuggestButton";
import { useCollege } from "./usePersonal";

const SORTED = sortPerks(PERKS);

export default function PerkList() {
  const [text, setText] = useState("");
  const [need, setNeed] = useState<NeedId | "">("");
  const search = useRef<HTMLInputElement>(null);
  const choice = useCollege();
  const college = choice === "all" ? "" : choice;
  const later = useDeferredValue(text);
  const filtering = !!(later.trim() || need);
  const wanted = NEEDS.find((n) => n.id === need);
  const matches = filterPerks(SORTED, { text: later, category: "", college }).filter((p) => !wanted || wanted.match(p));
  const results = matches.filter((p) => !p.closed);
  const closed = matches.filter((p) => p.closed);
  const mine = available(PERKS, choice);
  const query = matches.length === 0 ? cleanQuery(later) : "";
  // Wait for typing to stop, so one search is one event.
  useEffect(() => {
    if (!query) return;
    const timer = setTimeout(() => track("search_no_results", { query }), 1000);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="finder">
      <div className="space-y-4">
        <CollegePrompt />
        <div className="relative">
          <input
            ref={search}
            type="search"
            aria-label="Search perks"
            placeholder="Search: laptop, food, MetroCard"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="field pr-12 [&::-webkit-search-cancel-button]:appearance-none"
          />
          {text && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => {
                setText("");
                search.current?.focus();
              }}
              className="absolute inset-y-0 right-0 w-11 text-2xl"
            >
              ×
            </button>
          )}
        </div>
        <section aria-labelledby="need-q" className="space-y-2">
          <h2 id="need-q" className="font-bold">What do you need?</h2>
          <div className="needs">
            {NEEDS.map((n) => (
              <button key={n.id} type="button" className="chip" aria-pressed={need === n.id} onClick={() => startTransition(() => setNeed(need === n.id ? "" : n.id))}>
                {n.label}
              </button>
            ))}
          </div>
        </section>
      </div>

      <div className="min-w-0 space-y-6">
        {filtering ? (
          <section className="space-y-3">
            <h2 aria-live="polite" className="section-title">
              {results.length} {results.length === 1 ? "perk" : "perks"}
              {wanted && `: ${wanted.label.toLowerCase()}`}
            </h2>
            {matches.length === 0 ? (
              <>
                <p>{text.trim() ? `Nothing for '${text.trim()}' yet.` : "Nothing here yet."} Try one word, like food or laptop. Or start with these:</p>
                <ul className="tickets">
                  {topPicks(PERKS).map((p) => (
                    <PerkCard key={p.id} perk={p} />
                  ))}
                </ul>
                <SuggestButton label="Suggest it" />
              </>
            ) : (
              <ul className="tickets">
                {results.map((p) => (
                  <PerkCard key={p.id} perk={p} morph />
                ))}
              </ul>
            )}
          </section>
        ) : (
          <>
            <section className="space-y-3">
              <h2 className="section-title">New to CUNY? Do these first</h2>
              <ul className="tickets">
                {topPicks(PERKS).map((p) => (
                  <PerkCard key={p.id} perk={p} />
                ))}
              </ul>
            </section>
            <Progress />
            <section className="space-y-5">
              <h2 className="section-title">All {mine.length} perks</h2>
              <GroupedPerks perks={mine} />
            </section>
          </>
        )}
        {closed.length > 0 && (
          <details>
            <summary className="min-h-11 cursor-pointer content-center font-semibold">Coming back soon ({closed.length})</summary>
            <ul className="tickets">
              {closed.map((p) => (
                <PerkCard key={p.id} perk={p} morph />
              ))}
            </ul>
          </details>
        )}
      </div>
    </div>
  );
}
