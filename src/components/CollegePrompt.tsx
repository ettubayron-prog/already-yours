"use client";

import { useState } from "react";
import { COLLEGES, type CollegeId } from "@/data/colleges";
import { countPick } from "@/lib/count";
import { collegeLabel, write } from "@/lib/personal";
import { useCollege } from "./usePersonal";

const QUICK: CollegeId[] = ["bmcc", "baruch", "hunter", "queens", "brooklyn", "city-tech", "john-jay", "laguardia"];

export default function CollegePrompt() {
  const college = useCollege();
  const [editing, setEditing] = useState(false);
  const [other, setOther] = useState(false);

  // The chooser disappears on choice, so keyboard focus moves to "Change".
  function choose(value: string) {
    write("college", value);
    countPick(value);
    setEditing(false);
    setOther(false);
    requestAnimationFrame(() => document.getElementById("college-change")?.focus());
  }

  if (college && !editing)
    return (
      <p className="college-line">
        <b>{college === "all" ? "All colleges" : collegeLabel(college)}</b>
        <span aria-hidden> · </span>
        <button id="college-change" type="button" className="btn-text" onClick={() => setEditing(true)}>
          Change<span className="sr-only"> college</span>
        </button>
      </p>
    );
  return (
    <section aria-labelledby="college-q" className={`chooser space-y-2 ${editing ? "editing" : ""}`}>
      <div className="flex items-center justify-between">
        <h2 id="college-q" className="font-bold">What&apos;s your college?</h2>
        <button type="button" className="btn-text" onClick={() => choose("all")}>
          {editing ? "All colleges" : "Skip"}
        </button>
      </div>
      <div className="colleges">
        {QUICK.map((id) => (
          <button key={id} type="button" className="chip" onClick={() => choose(id)}>
            {collegeLabel(id).replace(/ College$/, "")}
          </button>
        ))}
        <button type="button" className="chip" aria-expanded={other} onClick={() => setOther(true)}>
          Other
        </button>
      </div>
      {other && (
        <select aria-label="Your college" defaultValue="" onChange={(e) => choose(e.target.value)} className="field">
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
