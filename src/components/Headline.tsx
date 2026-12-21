"use client";

import { PERKS } from "@/data/perks";
import { available, collegeLabel } from "@/lib/personal";
import { useCollege } from "./usePersonal";

export default function Headline() {
  const college = useCollege();
  return (
    <h1 tabIndex={-1} className="text-2xl font-bold leading-tight">
      {available(PERKS, college).length} perks and discounts for {collegeLabel(college)} students
    </h1>
  );
}
