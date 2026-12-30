"use client";

import { useEffect } from "react";

export default function Offline() {
  useEffect(() => {
    // Not in development: a saved copy would hide the change being made.
    if (process.env.NODE_ENV === "production") navigator.serviceWorker?.register("/sw.js").catch(() => {});
  }, []);
  return null;
}
