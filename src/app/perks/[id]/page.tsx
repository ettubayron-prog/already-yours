import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { collegeNames, OpenTag } from "@/components/PerkCard";
import SuggestButton from "@/components/SuggestButton";
import { PERKS } from "@/data/perks";

// Pattern from node_modules/next/dist/docs/app/api-reference/file-conventions/dynamic-routes.md (params is a Promise)
// and .../route-segment-config/dynamicParams.md (false => 404 for ids not in generateStaticParams).
export const dynamicParams = false;

export function generateStaticParams() {
  return PERKS.map((p) => ({ id: p.id }));
}

const find = (id: string) => PERKS.find((p) => p.id === id);

export async function generateMetadata({ params }: PageProps<"/perks/[id]">): Promise<Metadata> {
  const perk = find((await params).id);
  return { title: perk ? `${perk.name} | CUNY Perks` : "CUNY Perks" };
}

export default async function PerkPage({ params }: PageProps<"/perks/[id]">) {
  const perk = find((await params).id);
  if (!perk) notFound();
  return (
    <main className="mx-auto w-full max-w-2xl space-y-4 px-4 py-6">
      <Link href="/" className="inline-flex min-h-11 items-center font-semibold text-blue-700 underline">
        Back to all perks
      </Link>
      <header>
        <p className="text-sm font-semibold text-blue-700">{perk.category}</p>
        <h1 className="text-2xl font-bold">{perk.name}</h1>
        {perk.openToAll && <OpenTag />}
      </header>
      <p>{perk.summary}</p>
      {perk.eligibility && (
        <section>
          <h2 className="font-bold">Eligibility</h2>
          <p>{perk.eligibility}</p>
        </section>
      )}
      {perk.expires && (
        <section>
          <h2 className="font-bold">Expires</h2>
          <p>{perk.expires}</p>
        </section>
      )}
      <section>
        <h2 className="font-bold">How to claim</h2>
        <p>{perk.howToClaim}</p>
      </section>
      {!perk.openToAll && (
        <section>
          <h2 className="font-bold">Colleges</h2>
          <p>{collegeNames(perk)}</p>
        </section>
      )}
      <p>
        <a href={perk.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold text-blue-700 underline">
          Source
        </a>
        <br />
        Last verified: {perk.lastVerified}
      </p>
      <SuggestButton />
    </main>
  );
}
