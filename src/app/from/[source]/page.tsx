import type { Metadata } from "next";
import Link from "next/link";
import Redirect from "@/components/Redirect";
import { SOURCES } from "@/lib/sources";

export const dynamicParams = false;
export const metadata: Metadata = { robots: { index: false } };

export function generateStaticParams() {
  return SOURCES.map((source) => ({ source }));
}

export default function From() {
  return (
    <main className="px-4 py-10 text-center">
      <Redirect to="/" />
      <noscript>
        <meta httpEquiv="refresh" content="0;url=/" />
      </noscript>
      <p>Opening Already Yours…</p>
      <Link href="/" className="link">
        Tap here if nothing happens
      </Link>
    </main>
  );
}
