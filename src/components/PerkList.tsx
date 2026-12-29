"use client";

import { startTransition, useEffect, useRef, useState, type ReactNode } from "react";
import { PERKS } from "@/data/perks";
import { current } from "@/lib/dates";
import { sortPerks } from "@/lib/filter";
import { headlinePerks, NEEDS, type NeedId } from "@/lib/needs";
import { available, yearlyTotal } from "@/lib/personal";
import { countNoResults } from "@/lib/count";
import { closestNeeds, searchPerks, withTranslation } from "@/lib/search";
import BoxHint from "./BoxHint";
import CollegePrompt from "./CollegePrompt";
import Deadlines from "./Deadlines";
import GroupedPerks from "./GroupedPerks";
import PerkCard from "./PerkCard";
import Progress from "./Progress";
import SuggestButton from "./SuggestButton";
import WinterNotice from "./WinterNotice";
import { useCollege, useDay } from "./usePersonal";
import useView, { startingView } from "./useView";
import { useT } from "./Lang";

const SORTED = sortPerks(PERKS);

// The two things a hungry or broke student came for: on the first screen.
const URGENT = NEEDS.filter((n) => n.id === "food" || n.id === "money");

const counted = new Set<string>();

export default function PerkList({ children }: { children: ReactNode }) {
  const [start] = useState(startingView);
  const { t, lang } = useT();
  const [text, setText] = useState(start.q);
  const [need, setNeed] = useState<NeedId | "">(start.need);
  const search = useRef<HTMLInputElement>(null);
  const choice = useCollege();
  const college = choice === "all" ? "" : choice;
  useView({ q: text, need, college: choice }, (view) => {
    setText(view.q);
    setNeed(view.need);
  });
  const filtering = !!(text.trim() || need);
  const today = useDay();
  const perks = current(SORTED, today);
  const wanted = NEEDS.find((n) => n.id === need);
  const pool = lang === "es" ? withTranslation(perks, t) : perks;
  const matches = searchPerks(pool, text, college).filter((p) => !wanted || wanted.match(p));
  const results = matches.filter((p) => !p.closed);
  // Hungry comes before thrifty: free food ahead of discounts.
  if (need === "food") results.sort((a, b) => Number(a.cost !== "free") - Number(b.cost !== "free"));
  const closed = matches.filter((p) => p.closed);

  // A search that found nothing is counted once it stops changing. The words are not sent.
  const nothing = text.trim().length > 2 && results.length === 0 ? text.trim().toLowerCase() : "";
  useEffect(() => {
    if (!nothing || counted.has(nothing)) return;
    const timer = setTimeout(() => {
      counted.add(nothing);
      countNoResults();
    }, 1500);
    return () => clearTimeout(timer);
  }, [nothing]);
  const mine = available(current(PERKS, today), choice);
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
        {/* Above the ticket: someone who needs food today sees this before the newspapers. */}
        <div className="shortcuts">
          {URGENT.map((n) => (
            <button key={n.id} type="button" className="btn" onClick={() => jump(n.id)}>
              {t(n.label)}
            </button>
          ))}
        </div>
        <div className="hero-ticket">
          <ul>
            <PerkCard perk={first} />
          </ul>
          <BoxHint />
        </div>
      </header>

      {!filtering && <Deadlines />}

      <div id="find" className="block column space-y-4">
        <section aria-labelledby="need-q" className="space-y-4">
          <h2 id="need-q" className="section-title text-center">{t("What do you need?")}</h2>
          <div className="needs">
            {NEEDS.map((n) => (
              <button key={n.id} type="button" className="chip" aria-pressed={need === n.id} onClick={() => startTransition(() => setNeed(need === n.id ? "" : n.id))}>
                {t(n.label)}
              </button>
            ))}
          </div>
        </section>
        <div className="relative">
          <input
            ref={search}
            type="search"
            aria-label={t("Search perks")}
            placeholder={t("Try: laptop, food")}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="field pr-12 [&::-webkit-search-cancel-button]:appearance-none"
          />
          {text && (
            <button
              type="button"
              aria-label={t("Clear search")}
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
              {t(wanted?.label ?? "Results")}
              <span aria-hidden className="count"> {results.length}</span>
              <span className="sr-only">
                {t(results.length === 1 ? ", {n} perk" : ", {n} perks", { n: results.length })}
              </span>
            </h2>
            {/* Jumping to the results skips the question above, so it moves down here with them. */}
            <CollegePrompt />
            {need === "food" && <WinterNotice />}
            {matches.length === 0 ? (
              <>
                <p>
                  {text.trim() ? t("Nothing for '{text}' yet.", { text: text.trim() }) : t("Nothing here yet.")} {t("These may help:")}
                </p>
                <div className="needs">
                  {closestNeeds(text).map((n) => (
                    <button key={n.id} type="button" className="chip" onClick={() => jump(n.id)}>
                      {t(n.label)}
                    </button>
                  ))}
                </div>
                <SuggestButton label="Suggest a perk" />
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
              <h2 className="section-title text-center">{t("The rest of that ${n}", { n: yearlyTotal(headlinePerks(PERKS)) })}</h2>
              <ul className="tickets pair">
                {others.map((p) => (
                  <PerkCard key={p.id} perk={p} />
                ))}
              </ul>
            </section>
            <Progress />
            <section className="space-y-5">
              <h2 className="section-title text-center">{t("All {n} perks", { n: mine.length })}</h2>
              <GroupedPerks perks={mine} />
            </section>
          </>
        )}
        {closed.length > 0 && (
          <details>
            <summary className="min-h-11 cursor-pointer content-center font-semibold">{t("Closed or reopening ({n})", { n: closed.length })}</summary>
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
