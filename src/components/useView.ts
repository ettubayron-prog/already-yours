"use client";

import { useEffect, useRef, useState } from "react";
import { preview, type Choice } from "@/lib/personal";
import { readView, viewUrl, type View } from "@/lib/url";

const filtered = (v: { q: string; need: string }) => !!(v.q.trim() || v.need);

// False while the static page hydrates, so the first render matches it. After that, a return with Back
// renders the results at once and the browser can put the scroll where it was.
let hydrated = false;
export const startingView = (): View => (hydrated ? readView(location.search) : { q: "", need: "", college: "" });

// Keeps the address and the screen the same: reads it on arrival and on Back, writes it on every change.
export default function useView(view: { q: string; need: View["need"]; college: Choice }, show: (view: View) => void) {
  const [loaded, setLoaded] = useState(false);
  const latest = useRef(show);
  useEffect(() => {
    latest.current = show;
  });

  useEffect(() => {
    const returning = hydrated;
    hydrated = true;
    const load = () => {
      const next = readView(location.search);
      if (next.college) preview("college", next.college);
      latest.current(next);
      setLoaded(true);
      return next;
    };
    // Next frame: the static page renders first, with nothing chosen.
    const frame = requestAnimationFrame(() => {
      // Someone who arrives on a filtered link should land on the results, not on the headline.
      if (filtered(load()) && !returning && window.scrollY < 50) requestAnimationFrame(() => document.getElementById("find")?.scrollIntoView());
    });
    window.addEventListener("popstate", load);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("popstate", load);
    };
  }, []);

  const { q, need, college } = view;
  useEffect(() => {
    if (!loaded) return;
    const next = viewUrl(location.pathname, { q, need, college }, location.search);
    if (next === location.pathname + location.search) return;
    // A new history entry only when filtering starts, so one Back clears it and typing adds none.
    const start = filtered({ q, need }) && !filtered(readView(location.search));
    history[start ? "pushState" : "replaceState"](null, "", next);
  }, [loaded, q, need, college]);
}
