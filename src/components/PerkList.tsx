"use client";

import { track } from "@vercel/analytics";
import { startTransition, useEffect, useRef, useState, type ReactNode } from "react";
import { PERKS } from "@/data/perks";
import { filterPerks, sortPerks } from "@/lib/filter";
import { headlinePerks, NEEDS, topPicks, type NeedId } from "@/lib/needs";
import { available, cleanQuery, yearlyTotal } from "@/lib/personal";
import CollegePrompt from "./CollegePrompt";
import GroupedPerks from "./GroupedPerks";
import PerkCard from "./PerkCard";
import Progress from "./Progress";
import SuggestButton from "./SuggestButton";
import { useCollege } from "./usePersonal";

const SORTED = sortPerks(PERKS);

// The two things a hungry or broke student came for: on the first screen.
const URGENT = NEEDS.filter((n) => n.id === "food" || n.id === "money");

export default function PerkList({ children }: { children: ReactNode }) {
  const [text, setText] = useState("");
  const [need, setNeed] = useState<NeedId | "">("");
  const search = useRef<HTMLInputElement>(null);
  const choice = useCollege();
  const college = choice === "all" ? "" : choice;
  const filtering = !!(text.trim() || need);
  const wanted = NEEDS.find((n) => n.id === need);
  const matches = filterPerks(SORTED, { text: text, category: "", college }).filter((p) => !wanted || wanted.match(p));
  const results = matches.filter((p) => !p.closed);
  // Hungry comes before thrifty: free food ahead of discounts.
  if (need === "food") results.sort((a, b) => Number(a.cost !== "free") - Number(b.cost !== "free"));
  const closed = matches.filter((p) => p.closed);
  const mine = available(PERKS, choice);
  const query = matches.length === 0 ? cleanQuery(text) : "";
  // Wait for typing to stop, so one search is one event.
  useEffect(() => {
    if (!query) return;
    const timer = setTimeout(() => track("search_no_results", { query }), 1000);
    return () => clearTimeout(timer);
  }, [query]);
  const [first, ...others] = headlinePerks(PERKS);

  function jump(id: NeedId) {
    setText("");
    setNeed(id);
    // After the results have rendered, or the page may still be too short to scroll.
    requestAnimationFrame(() => {
      document.querySelector<HTMLElement>("#results h2")?.focus({ preventScroll: true });
      document.getElementById("results")?.scrollIntoView();
    });
  }

  return (
    <>
      <header className="hero">
        {children}
        <ul className="hero-ticket">
          <PerkCard perk={first} />
        </ul>
        <div className="shortcuts">
          {URGENT.map((n) => (
            <button key={n.id} type="button" className="btn" onClick={() => jump(n.id)}>
              {n.label}
            </button>
          ))}
        </div>
      </header>

      <div className="block column space-y-4">
        <section aria-labelledby="need-q" className="space-y-4">
          <h2 id="need-q" className="section-title text-center">What do you need?</h2>
          <div className="needs">
            {NEEDS.map((n) => (
              <button key={n.id} type="button" className="chip" aria-pressed={need === n.id} onClick={() => startTransition(() => setNeed(need === n.id ? "" : n.id))}>
                {n.label}
              </button>
            ))}
          </div>
        </section>
        <div className="relative">
          <input
            ref={search}
            type="search"
            aria-label="Search perks"
            placeholder="Try: laptop, food"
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
        {!filtering && <CollegePrompt />}
      </div>

      <div id="results" className="mt-10 min-w-0 space-y-16">
        {filtering ? (
          <section className="space-y-3">
            <h2 tabIndex={-1} aria-live="polite" aria-atomic="true" className="section-title">
              {wanted?.label ?? "Results"}
              <span aria-hidden className="count"> {results.length}</span>
              <span className="sr-only">
                , {results.length} {results.length === 1 ? "perk" : "perks"}
              </span>
            </h2>
            {/* Jumping to the results skips the question above, so it moves down here with them. */}
            <CollegePrompt />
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
              <h2 className="section-title text-center">The rest of that ${yearlyTotal(headlinePerks(PERKS))}</h2>
              <ul className="tickets pair">
                {others.map((p) => (
                  <PerkCard key={p.id} perk={p} />
                ))}
              </ul>
            </section>
            <Progress />
            <section className="space-y-5">
              <h2 className="section-title text-center">All {mine.length} perks</h2>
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
    </>
  );
}
