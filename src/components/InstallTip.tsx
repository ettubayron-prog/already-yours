"use client";

import { useState, useSyncExternalStore } from "react";

const KEY = "install-tip-dismissed";

// True only on an iPhone browser that has not installed or dismissed; false during prerender.
function wantsTip(): boolean {
  if (!/iPhone|iPod/.test(navigator.userAgent)) return false;
  if ((navigator as Navigator & { standalone?: boolean }).standalone) return false;
  try {
    return localStorage.getItem(KEY) === null;
  } catch {
    return true; // storage blocked: show the tip
  }
}
const subscribe = () => () => {};

export default function InstallTip() {
  const wanted = useSyncExternalStore(subscribe, wantsTip, () => false);
  const [dismissed, setDismissed] = useState(false);

  if (!wanted || dismissed) return null;
  return (
    <div className="flex items-center gap-2 rounded-xl bg-blue-50 pl-3 text-sm">
      <p className="flex-1 py-2">
        <b>Add to your home screen:</b> Share → Add to Home Screen
      </p>
      <button
        type="button"
        aria-label="Dismiss"
        onClick={() => {
          setDismissed(true);
          try {
            localStorage.setItem(KEY, "1");
          } catch {}
        }}
        className="min-h-11 min-w-11 text-xl"
      >
        ×
      </button>
    </div>
  );
}
