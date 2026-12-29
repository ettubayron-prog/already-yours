"use client";

import { useState } from "react";
import { DEADLINES } from "@/data/deadlines";
import { upcoming } from "@/lib/deadlines";
import { shortDate } from "@/lib/dates";
import { useCollege, useToday } from "./usePersonal";
import { useT } from "./Lang";

// Empty in the static HTML, so "past" is judged on the visitor's day, not the build's.
export default function Deadlines() {
  const today = useToday();
  const choice = useCollege();
  const [all, setAll] = useState(false);
  const { t, lang } = useT();
  const next = today ? upcoming(DEADLINES, today, choice === "all" ? "" : choice) : [];
  if (!next.length) return null;
  return (
    <section aria-labelledby="deadlines" className="block column">
      <h2 id="deadlines" className="section-title mb-4 text-center">{t("Deadlines")}</h2>
      <ul className="space-y-4">
        {next.slice(0, all ? undefined : 3).map((d) => (
          <li key={d.id}>
            <p className="font-semibold">
              {shortDate(d.date, lang)}: {t(d.label)}
            </p>
            <div className="flex gap-6">
              <a href={`/remind/deadline-${d.id}${lang === "es" ? ".es" : ""}.ics`} download className="link" aria-label={`${t("Remind me")}: ${t(d.label)}`}>
                {t("Remind me")}
              </a>
              <a href={d.sourceUrl} className="link" aria-label={`${t("Official page")}: ${t(d.label)}`}>
                {t("Official page")}
              </a>
            </div>
          </li>
        ))}
      </ul>
      {next.length > 3 && (
        <button type="button" className="btn-text" aria-expanded={all} onClick={() => setAll(!all)}>
          {all ? t("Show fewer") : t("Show all {n}", { n: next.length })}
          <span className="sr-only"> {t("deadlines")}</span>
        </button>
      )}
    </section>
  );
}
