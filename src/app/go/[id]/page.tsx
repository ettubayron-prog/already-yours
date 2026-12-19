import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Redirect from "@/components/Redirect";
import { PERKS } from "@/data/perks";

export const dynamicParams = false;
export const metadata: Metadata = { robots: { index: false } };

export function generateStaticParams() {
  return PERKS.map((p) => ({ id: p.id }));
}

export default async function Go({ params }: PageProps<"/go/[id]">) {
  const { id } = await params;
  const perk = PERKS.find((p) => p.id === id);
  if (!perk) notFound();
  return (
    <main className="px-4 py-10 text-center">
      <Redirect to={perk.sourceUrl} />
      <noscript>
        <meta httpEquiv="refresh" content={`0;url=${perk.sourceUrl}`} />
      </noscript>
      <p>Opening the official page…</p>
      <a href={perk.sourceUrl} className="inline-flex min-h-11 items-center font-semibold text-blue-700 underline">
        Tap here if nothing happens
      </a>
    </main>
  );
}
