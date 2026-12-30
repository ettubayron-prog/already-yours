"use client";

import { aboutCollege } from "@/lib/personal";
import { useCollege } from "./usePersonal";

// Child care lists an age range for each of 17 colleges: the visitor's goes first, in bold.
export default function WhoCanGet({ title, items }: { title: string; items: string[] }) {
  const college = useCollege();
  const sorted = [...items].sort((a, b) => Number(aboutCollege(b, college)) - Number(aboutCollege(a, college)));
  return (
    <section>
      <h2 className="group-title mb-2">{title}</h2>
      <ul className="list-disc space-y-1 pl-5 wrap-break-word">
        {sorted.map((i) => (
          <li key={i} className={aboutCollege(i, college) ? "font-bold" : undefined}>{i}</li>
        ))}
      </ul>
    </section>
  );
}
