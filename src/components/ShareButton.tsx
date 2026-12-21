"use client";

import { track } from "@vercel/analytics";
import { useState } from "react";

export default function ShareButton({ perk, text, url }: { perk: string; text: string; url: string }) {
  const [toast, setToast] = useState("");

  async function share() {
    track("share_click", { perk });
    // Phones get the share sheet; desktops copy the link.
    if (navigator.share && matchMedia("(pointer: coarse)").matches) {
      await navigator.share({ text: `${text}:`, url }).catch(() => {}); // closing the sheet rejects
      return;
    }
    try {
      await navigator.clipboard.writeText(`${text}: ${url}`);
      setToast("Link copied");
      setTimeout(() => setToast(""), 3000);
    } catch {
      setToast(`Copy this link: ${url}`);
    }
  }

  return (
    <>
      <button type="button" onClick={share} className="flex min-h-14 w-full items-center justify-center rounded-xl border-2 border-blue-700 text-lg font-bold text-blue-700">
        Send to a friend
      </button>
      <p role="status" className={toast ? "fixed inset-x-4 bottom-4 mx-auto max-w-sm rounded-xl bg-gray-900 p-3 text-center font-semibold break-words text-white" : "sr-only"}>
        {toast}
      </p>
    </>
  );
}
