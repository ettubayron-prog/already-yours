"use client";

import { localePath } from "@/lib/i18n";
import { useT } from "./Lang";

// Plain <a>: a full load makes /go count as its own page view, which is how "Get mine" is measured.
export default function GetIt({ id, label = "Get mine" }: { id: string; label?: string }) {
  const { t, lang } = useT();
  return (
    <a href={localePath(lang, `/go/${id}`)} className="btn">
      {t(label)}
    </a>
  );
}
