"use client";

import { track } from "@vercel/analytics";
import { useEffect } from "react";

export default function GetIt({ id }: { id: string }) {
  useEffect(() => track("perk_open", { perk: id }), [id]);
  // Plain <a>: a full load makes /go count as its own page view.
  return (
    <a href={`/go/${id}`} onClick={() => track("get_it_click", { perk: id })} className="flex min-h-14 items-center justify-center rounded-xl bg-blue-700 text-lg font-bold text-white">
      Get it
    </a>
  );
}
