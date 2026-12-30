"use client";

import { useState } from "react";
import { COLLEGES, type CollegeId } from "@/data/colleges";
import { countPick } from "@/lib/count";
import { collegeLabel, write } from "@/lib/personal";
import { useCollege } from "./usePersonal";
import { useT } from "./Lang";

const QUICK: CollegeId[] = ["bmcc", "baruch", "hunter", "queens", "brooklyn", "city-tech", "john-jay", "laguardia"];

export default function CollegePrompt() {
  const college = useCollege();
  const { t } = useT();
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
        <b>{college === "all" ? t("All colleges") : collegeLabel(college)}</b>
        <span aria-hidden> · </span>
        <button id="college-change" type="button" className="btn-text" onClick={() => setEditing(true)}>
          {t("Change")}<span className="sr-only"> {t("college")}</span>
        </button>
      </p>
    );
  return (
    <section aria-labelledby="college-q" className={`chooser space-y-2 ${editing ? "editing" : ""}`}>
      <div className="flex items-center justify-between">
        <h2 id="college-q" className="font-bold">{t("What's your college?")}</h2>
        <button type="button" className="btn-text" onClick={() => choose("all")}>
          {t(editing ? "All colleges" : "Skip")}
        </button>
      </div>
      <div className="colleges">
        {QUICK.map((id) => (
          <button key={id} type="button" className="chip" onClick={() => choose(id)}>
            {collegeLabel(id).replace(/ College$/, "")}
          </button>
        ))}
        <button type="button" className="chip" aria-expanded={other} onClick={() => setOther(true)}>
          {t("Other")}
        </button>
      </div>
      {other && (
        <select aria-label={t("Your college")} defaultValue="" onChange={(e) => choose(e.target.value)} className="field">
          <option value="" disabled>
            {t("Pick your college")}
          </option>
          {COLLEGES.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      )}
    </section>
  );
}
