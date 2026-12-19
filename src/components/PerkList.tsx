"use client";

import { useState } from "react";
import { COLLEGES } from "@/data/colleges";
import { PERKS } from "@/data/perks";
import { filterPerks } from "@/lib/filter";
import { CATEGORIES, type Category, type CollegeId } from "@/lib/types";
import PerkCard from "./PerkCard";
import SuggestButton from "./SuggestButton";

const control = "min-h-11 w-full rounded-lg border-2 border-gray-500 bg-white px-3 text-base";

export default function PerkList() {
  const [text, setText] = useState("");
  const [category, setCategory] = useState<Category | "">("");
  const [college, setCollege] = useState<CollegeId | "">("");
  const results = filterPerks(PERKS, { text, category, college });

  return (
    <section className="space-y-3">
      <input
        type="search"
        aria-label="Search perks"
        placeholder="Search perks"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className={control}
      />
      <select aria-label="Category" value={category} onChange={(e) => setCategory(e.target.value as Category | "")} className={control}>
        <option value="">All categories</option>
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      <select aria-label="College" value={college} onChange={(e) => setCollege(e.target.value as CollegeId | "")} className={control}>
        <option value="">All colleges</option>
        {COLLEGES.map((c) => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>
      <p aria-live="polite" className="font-semibold">
        {results.length} {results.length === 1 ? "perk" : "perks"}
      </p>
      {results.length === 0 ? (
        <div className="space-y-3">
          <p>No perks match. Try a different word or filter.</p>
          <SuggestButton />
        </div>
      ) : (
        <ul className="space-y-3">
          {results.map((p) => (
            <PerkCard key={p.id} perk={p} />
          ))}
        </ul>
      )}
    </section>
  );
}
