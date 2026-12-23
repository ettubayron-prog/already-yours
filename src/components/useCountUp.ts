"use client";

import { useEffect, useRef, useState } from "react";
import { countStep } from "@/lib/motion";

export function useCountUp(target: number): number {
  const [shown, setShown] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const start = performance.now();
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const first = from.current;
    let frame = requestAnimationFrame(function step(now) {
      const t = still ? 1 : (now - start) / 280;
      from.current = countStep(first, target, t);
      setShown(from.current);
      if (t < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [target]);
  return shown;
}
