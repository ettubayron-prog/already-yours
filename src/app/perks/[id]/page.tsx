import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import ClaimedCheckbox from "@/components/ClaimedCheckbox";
import FreeUntil from "@/components/FreeUntil";
import GetIt from "@/components/GetIt";
import MoreLikeThis from "@/components/MoreLikeThis";
import NewBadge from "@/components/NewBadge";
import ShareButton from "@/components/ShareButton";
import SuggestButton from "@/components/SuggestButton";
import WinterNotice from "@/components/WinterNotice";
import { PERKS } from "@/data/perks";
import { SITE_URL } from "@/lib/config";
import { shortDate } from "@/lib/filter";
import { shareText, yearlyTotal } from "@/lib/personal";

// Pattern from node_modules/next/dist/docs/app/api-reference/file-conventions/dynamic-routes.md (params is a Promise)
// and .../route-segment-config/dynamicParams.md (false => 404 for ids not in generateStaticParams).
export const dynamicParams = false;

export function generateStaticParams() {
  return PERKS.map((p) => ({ id: p.id }));
}

const find = (id: string) => PERKS.find((p) => p.id === id);

export async function generateMetadata({ params }: PageProps<"/perks/[id]">): Promise<Metadata> {
  const perk = find((await params).id);
  return perk ? { title: `${perk.name} | Already Yours`, description: perk.summary } : { title: "Already Yours" };
}

// "Room S-230" must not break at its hyphen.
const keepRooms = (text: string) =>
  text.split(/(Room [\w.-]*\w)/i).map((part, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part));

export default async function PerkPage({ params }: PageProps<"/perks/[id]">) {
  const perk = find((await params).id);
  if (!perk) notFound();
  const who = perk.eligibility ?? [perk.tag ?? "CUNY students. The official page lists no other rules."];
  return (
    <main className="page perk-page space-y-8">
      <Link href="/" className="link">
        Back to all perks
      </Link>
      <ViewTransition name={`ticket-${perk.id}`}>
      <header className="ticket">
        <div className="ticket-body py-6">
          <p className="ticket-tag">{perk.category}</p>
          <h1 className="page-title">
            {perk.name}
            <NewBadge perk={perk} />
          </h1>
          <p className="muted">{perk.blurb}</p>
          <p className="ticket-value mt-2">
            {perk.price && (
              <>
                <span className="sr-only">Normally </span>
                <s className="was">{perk.price}</s>
                <span className="sr-only">, now </span>{" "}
              </>
            )}
            {perk.value}
          </p>
        </div>
        <div className="ticket-stub">
          <ClaimedCheckbox id={perk.id} name={perk.name} compact />
        </div>
      </header>
      </ViewTransition>
      <div className="space-y-2">
        <p className="text-xl leading-snug">{perk.summary}</p>
        {perk.freeUntil && <FreeUntil date={perk.freeUntil} className="flex font-bold" />}
        {perk.period === "month" && <p className="muted">That&apos;s ${yearlyTotal([perk])} a year you don&apos;t pay.</p>}
        {perk.closed && (
          <p className="font-bold">{perk.reopens ? `Opens ${shortDate(perk.reopens)}. Check the official page before you go.` : "Not open right now."}</p>
        )}
        {perk.closed && perk.category === "Food" && (
          <div>
            <p>Need food before then? These pantries take any CUNY student:</p>
            <ul>
              {PERKS.filter((p) => p.pantry && p.anyCuny && !p.closed).map((p) => (
                <li key={p.id}>
                  <Link href={`/perks/${p.id}`} className="link">
                    {p.name}
                    {p.hours && `, ${p.hours}`}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      {perk.pantry && <WinterNotice extra={perk.winterNote} />}
      {perk.gets && <Bullets title="What you get" items={perk.gets} />}
      <section>
        <h2 className="group-title mb-2">Who can get it</h2>
        <ul className="list-disc space-y-1 pl-5">
          {who.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="group-title mb-2">How to get it</h2>
        <ol className="list-decimal space-y-2 pl-6 wrap-break-word">
          {perk.howToClaim.map((i) => (
            <li key={i}>{keepRooms(i)}</li>
          ))}
        </ol>
        {perk.hours && (
          <p className="mt-2">
            <b>Hours:</b> {keepRooms(perk.hours)}
          </p>
        )}
        {perk.phone && (
          <a href={`tel:+1${perk.phone.replaceAll("-", "")}`} className="link">
            Call {perk.phone}
          </a>
        )}
      </section>
      {perk.keep && (
        <Bullets title="To keep it" items={perk.keep}>
          {perk.keepUrl && (
            <a href={perk.keepUrl} className="link">
              Requirements on {new URL(perk.keepUrl).hostname.replace(/^www\./, "")}
            </a>
          )}
        </Bullets>
      )}
      <section>
        <h2 className="group-title mb-2">Official source</h2>
        <a href={perk.sourceUrl} className="link wrap-anywhere">
          {new URL(perk.sourceUrl).hostname.replace(/^www\./, "")}
        </a>
        <p className="muted">
          Checked {shortDate(perk.lastVerified)}.{perk.expires && <> Expires {shortDate(perk.expires)}.</>}
        </p>
      </section>
      <ShareButton text={shareText(perk)} url={`${SITE_URL}/perks/${perk.id}`} />
      {perk.remind && (
        <div className="space-y-1">
          <a href={`/remind/${perk.id}.ics`} download className="btn-line">
            Remind me
          </a>
          <p className="muted">Adds a calendar note on {shortDate(perk.remind)}, {perk.remind.slice(0, 4)} to check if applications opened.</p>
        </div>
      )}
      {/* Sticks to the bottom of a phone screen while the page is read. */}
      <div className="get-bar">
        {perk.closed ? (
          <a href={perk.sourceUrl} className="btn-line">
            See official page
          </a>
        ) : (
          <GetIt id={perk.id} label={perk.pantry ? "Hours and official page" : undefined} />
        )}
      </div>
      <p className="flex flex-wrap gap-2 empty:hidden">
        <SuggestButton perk={perk.name} />
        <SuggestButton label="Report a problem" perk={perk.name} report />
      </p>
      <MoreLikeThis id={perk.id} />
    </main>
  );
}

function Bullets({ title, items, children }: { title: string; items: string[]; children?: React.ReactNode }) {
  return (
    <section>
      <h2 className="group-title mb-2">{title}</h2>
      <ul className="list-disc space-y-1 pl-5">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
      {children}
    </section>
  );
}
