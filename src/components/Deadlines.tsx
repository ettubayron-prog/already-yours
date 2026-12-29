"use client";

import { useState, useSyncExternalStore } from "react";
import { DEADLINES } from "@/data/deadlines";
import { upcoming } from "@/lib/deadlines";
import { shortDate } from "@/lib/filter";
import { subscribe } from "@/lib/personal";
import { nyDay } from "@/lib/winter";
import { useCollege } from "./usePersonal";

// Empty in the static HTML, so "past" is judged on the visitor's day, not the build's.
export default function Deadlines() {
  const today = useSyncExternalStore(subscribe, () => nyDay(new Date()), () => "");
  const choice = useCollege();
  const [all, setAll] = useState(false);
  const next = today ? upcoming(DEADLINES, today, choice === "all" ? "" : choice) : [];
  if (!next.length) return null;
  return (
    <section aria-labelledby="deadlines" className="block column">
      <h2 id="deadlines" className="section-title mb-4 text-center">Deadlines</h2>
      <ul className="space-y-4">
        {next.slice(0, all ? undefined : 3).map((d) => (
          <li key={d.id}>
            <p className="font-semibold">
              {shortDate(d.date)}: {d.label}
            </p>
            <div className="flex gap-6">
              <a href={`/remind/deadline-${d.id}.ics`} download className="link" aria-label={`Remind me: ${d.label}`}>
                Remind me
              </a>
              <a href={d.sourceUrl} className="link" aria-label={`Official page: ${d.label}`}>
                Official page
              </a>
            </div>
          </li>
        ))}
      </ul>
      {next.length > 3 && (
        <button type="button" className="btn-text" aria-expanded={all} onClick={() => setAll(!all)}>
          {all ? "Show fewer" : `Show all ${next.length}`}
          <span className="sr-only"> deadlines</span>
        </button>
      )}
    </section>
  );
}
