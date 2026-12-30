"use client";

import { COLLEGES, type CollegeId } from "@/data/colleges";
import { useCollege } from "./usePersonal";
import { useT } from "./Lang";

// With a college picked, only its rules. Without one, a closed section per college.
export default function CollegeRules({ rules }: { rules: Partial<Record<CollegeId, string[]>> }) {
  const choice = useCollege();
  const { t } = useT();
  const name = (id: string) => COLLEGES.find((c) => c.id === id)!.name;
  const list = (lines: string[]) => (
    <ul className="list-disc space-y-1 pl-5">
      {lines.map((l) => (
        <li key={l}>{t(l)}</li>
      ))}
    </ul>
  );
  if (choice && choice !== "all") {
    const mine = rules[choice];
    return (
      <section>
        <h2 className="group-title mb-2">{t("At {college}", { college: name(choice) })}</h2>
        {mine ? list(mine) : <p>{t("Ask your advisor what else your college requires.")}</p>}
      </section>
    );
  }
  return (
    <section>
      <h2 className="group-title mb-2">{t("Rules at your college")}</h2>
      {(Object.keys(rules) as CollegeId[]).map((id) => (
        <details key={id}>
          <summary className="link">{name(id)}</summary>
          {list(rules[id]!)}
        </details>
      ))}
    </section>
  );
}
