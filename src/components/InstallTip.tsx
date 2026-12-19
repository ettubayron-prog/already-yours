"use client";

import { useEffect, useState } from "react";

const KEY = "install-tip-dismissed";

export default function InstallTip() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const ios = /iPhone|iPod/.test(navigator.userAgent);
    const installed = (navigator as Navigator & { standalone?: boolean }).standalone;
    let dismissed = false;
    try {
      dismissed = localStorage.getItem(KEY) !== null;
    } catch {} // storage blocked: show the tip
    setShow(ios && !installed && !dismissed);
  }, []);

  if (!show) return null;
  return (
    <div className="flex items-center gap-2 rounded-xl bg-blue-50 pl-3 text-sm">
      <p className="flex-1 py-2">
        <b>Add to your home screen:</b> Share → Add to Home Screen
      </p>
      <button
        type="button"
        aria-label="Dismiss"
        onClick={() => {
          setShow(false);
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
