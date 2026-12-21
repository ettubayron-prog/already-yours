"use client";

import { useState } from "react";
import { COLLEGES, type CollegeId } from "@/data/colleges";
import { collegeLabel, write } from "@/lib/personal";
import { useCollege } from "./usePersonal";

const QUICK: CollegeId[] = ["bmcc", "baruch", "hunter", "queens", "brooklyn", "city-tech", "john-jay", "laguardia"];
const button = "min-h-11 rounded-full border-2 border-gray-500 bg-white px-4 text-sm font-semibold";

// The prompt disappears on choice, so hand keyboard focus to the headline it just changed.
function choose(value: string) {
  write("college", value);
  document.querySelector("h1")?.focus();
}

export default function CollegePrompt() {
  const college = useCollege();
  const [other, setOther] = useState(false);
  if (college) return null;
  return (
    <section aria-labelledby="college-q" className="space-y-2 rounded-2xl bg-gray-100 p-3">
      <h2 id="college-q" className="font-bold">What&apos;s your college?</h2>
      <div className="flex flex-wrap gap-2">
        {QUICK.map((id) => (
          <button key={id} type="button" className={button} onClick={() => choose(id)}>
            {collegeLabel(id)}
          </button>
        ))}
        <button type="button" className={button} aria-expanded={other} onClick={() => setOther(true)}>
          Other
        </button>
        <button type="button" className="min-h-11 px-3 text-sm font-semibold underline" onClick={() => choose("all")}>
          Skip
        </button>
      </div>
      {other && (
        <select aria-label="Your college" defaultValue="" onChange={(e) => choose(e.target.value)} className="min-h-11 w-full rounded-lg border-2 border-gray-500 bg-white px-3">
          <option value="" disabled>
            Pick your college
          </option>
          {COLLEGES.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      )}
    </section>
  );
}
