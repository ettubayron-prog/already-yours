"use client";

import { useEffect } from "react";
import type { CollegeId } from "@/data/colleges";
import { saveCollegeIfUnset } from "@/lib/personal";

export default function RememberCollege({ id }: { id: CollegeId }) {
  useEffect(() => saveCollegeIfUnset(id), [id]);
  return null;
}
