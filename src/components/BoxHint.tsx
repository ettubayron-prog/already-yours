"use client";

import { useT } from "./Lang";

// Says what "Got it?" asks, right where it is first seen. Under one ticket it sits by the box; over a list it lines up left.
export default function BoxHint({ list }: { list?: boolean }) {
  const { t } = useT();
  return <p className={`muted pt-1 text-sm ${list ? "" : "text-right"}`}>{t("Already have it? Check the box.")}</p>;
}
