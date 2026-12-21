import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { STYLE } from "@/components/categories";
import ClaimedCheckbox from "@/components/ClaimedCheckbox";
import GetIt from "@/components/GetIt";
import MoreLikeThis from "@/components/MoreLikeThis";
import ShareButton from "@/components/ShareButton";
import SuggestButton from "@/components/SuggestButton";
import { PERKS } from "@/data/perks";
import { SITE_URL } from "@/lib/config";
import { shortDate } from "@/lib/filter";
import { shareText } from "@/lib/personal";

// Pattern from node_modules/next/dist/docs/app/api-reference/file-conventions/dynamic-routes.md (params is a Promise)
// and .../route-segment-config/dynamicParams.md (false => 404 for ids not in generateStaticParams).
export const dynamicParams = false;

export function generateStaticParams() {
  return PERKS.map((p) => ({ id: p.id }));
}

const find = (id: string) => PERKS.find((p) => p.id === id);

export async function generateMetadata({ params }: PageProps<"/perks/[id]">): Promise<Metadata> {
  const perk = find((await params).id);
  return perk ? { title: `${perk.name} | CUNY Perks`, description: perk.summary } : { title: "CUNY Perks" };
}

export default async function PerkPage({ params }: PageProps<"/perks/[id]">) {
  const perk = find((await params).id);
  if (!perk) notFound();
  return (
    <main className="mx-auto w-full max-w-2xl space-y-4 px-4 py-6">
      <Link href="/" className="inline-flex min-h-11 items-center font-semibold text-blue-700 underline">
        Back to all perks
      </Link>
      <header className="space-y-1">
        <p className={`inline-block rounded px-2 text-sm font-semibold ${STYLE[perk.category].color}`}>
          {perk.category}
        </p>
        <h1 className="text-2xl font-bold">
          <span aria-hidden>{perk.emoji} </span>
          {perk.name}
        </h1>
        <p className="text-4xl font-extrabold text-blue-800">{perk.value}</p>
        <p>{perk.summary}</p>
      </header>
      <GetIt id={perk.id} />
      <ShareButton perk={perk.id} text={shareText(perk)} url={`${SITE_URL}/perks/${perk.id}`} />
      {perk.remind && (
        <div className="space-y-1">
          <a href={`/remind/${perk.id}.ics`} download className="flex min-h-14 w-full items-center justify-center rounded-xl border-2 border-blue-700 text-lg font-bold text-blue-700">
            Remind me
          </a>
          <p className="text-sm text-gray-700">Adds a calendar note on {shortDate(perk.remind)}, {perk.remind.slice(0, 4)} to check if applications opened.</p>
        </div>
      )}
      <ClaimedCheckbox id={perk.id} name={perk.name} />
      {perk.eligibility && <Bullets title="Who can get it" items={perk.eligibility} />}
      <Bullets title="How to claim" items={perk.howToClaim} />
      <p className="text-sm text-gray-700">
        {perk.expires && <>Expires {shortDate(perk.expires)}. </>}
        Updated {shortDate(perk.lastVerified)}
      </p>
      <p className="flex flex-wrap gap-2">
        <SuggestButton />
        <SuggestButton label="Report a problem" />
      </p>
      <MoreLikeThis id={perk.id} />
    </main>
  );
}

function Bullets({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h2 className="font-bold">{title}</h2>
      <ul className="list-disc space-y-1 pl-5 wrap-break-word">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </section>
  );
}
