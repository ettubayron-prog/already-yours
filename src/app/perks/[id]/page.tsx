import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import BoxHint from "@/components/BoxHint";
import ClaimedCheckbox from "@/components/ClaimedCheckbox";
import { Breadcrumbs } from "@/components/JsonLd";
import CollegeRules from "@/components/CollegeRules";
import FreeUntil from "@/components/FreeUntil";
import GetIt from "@/components/GetIt";
import MoreLikeThis from "@/components/MoreLikeThis";
import NewBadge from "@/components/NewBadge";
import ShareButton from "@/components/ShareButton";
import SuggestButton from "@/components/SuggestButton";
import Until, { Opening } from "@/components/Until";
import WinterNotice from "@/components/WinterNotice";
import { PERKS } from "@/data/perks";
import { SITE_URL } from "@/lib/config";
import { shortDate } from "@/lib/filter";
import { shareText, yearlyTotal } from "@/lib/personal";
import WhoCanGet from "@/components/WhoCanGet";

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
  const who = perk.eligibility ?? [perk.tag ?? "CUNY students"];
  return (
    <main className="page perk-page space-y-8">
      <Breadcrumbs name={perk.name} path={`/perks/${perk.id}`} />
      <Link href="/" className="link">
        Back to all perks
      </Link>
      <div>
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
                <s aria-hidden="true" className="was">{perk.price}</s>{" "}
              </>
            )}
            {perk.value}
            {perk.price && <span className="sr-only">, normally {perk.price}</span>}
          </p>
        </div>
        <div className="ticket-stub">
          <ClaimedCheckbox id={perk.id} name={perk.name} compact />
        </div>
      </header>
      </ViewTransition>
      {!perk.closed && <BoxHint />}
      </div>
      <div className="space-y-2">
        <p className="text-xl leading-snug">{perk.summary}</p>
        {perk.freeUntil && <FreeUntil date={perk.freeUntil} className="flex font-bold" withAfter />}
        {perk.expires && <Until date={perk.expires} after={<p className="font-bold">This ended on {shortDate(perk.expires)}. Check the official page.</p>} />}
        {perk.period === "month" && <p className="muted">That&apos;s ${yearlyTotal([perk])} a year you don&apos;t pay.</p>}
        {perk.closed && (
          <p className="font-bold">{perk.reopens ? <Opening date={perk.reopens} className="" onPage /> : "Not open right now."}</p>
        )}
        {perk.closed && perk.category === "Food" && (
          <div>
            <p>Need food right now? These pantries take any CUNY student:</p>
            <ul>
              {PERKS.filter((p) => p.pantry && p.anyCuny && !p.closed).map((p) => (
                <Until key={p.id} date={p.expires}>
                  <li>
                    <Link href={`/perks/${p.id}`} className="link">
                      {p.name}
                      {p.hours && `, ${p.hours}`}
                    </Link>
                  </li>
                </Until>
              ))}
            </ul>
          </div>
        )}
      </div>
      {perk.pantry && <WinterNotice extra={perk.winterNote} />}
      {perk.gets && <Bullets title="What you get" items={perk.gets} />}
      {who.length > 0 && <WhoCanGet title="Who can get it" items={who} />}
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
      {perk.keep && <Bullets title="How to keep it" items={perk.keep} />}
      {perk.ends && <Bullets title="What ends it or costs you" items={perk.ends} />}
      {perk.atCollege && <CollegeRules rules={perk.atCollege} />}
      <section>
        <h2 className="group-title mb-2">Official source</h2>
        <ul>
          {[perk.sourceUrl, ...(perk.moreSources ?? [])].map((u) => (
            <li key={u}>
              <a href={u} className="link wrap-anywhere">
                {perk.moreSources ? u.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "") : new URL(u).hostname.replace(/^www\./, "")}
              </a>
            </li>
          ))}
        </ul>
        <p className="muted">
          Checked {shortDate(perk.lastVerified)}.
          {perk.expires && (
            <Until date={perk.expires} after={<> Ended {shortDate(perk.expires)}.</>}>
              {" "}
              Expires {shortDate(perk.expires)}.
            </Until>
          )}
        </p>
      </section>
      <ShareButton text={shareText(perk)} url={`${SITE_URL}/perks/${perk.id}`} />
      {perk.remind && (
        <Until date={perk.remind}>
          <div className="space-y-1">
            <a href={`/remind/${perk.id}.ics`} download className="btn-line">
              Remind me
            </a>
            <p className="muted">Adds a calendar note on {shortDate(perk.remind)}, {perk.remind.slice(0, 4)} to check if applications opened.</p>
          </div>
        </Until>
      )}
      {/* Sticks to the bottom of a phone screen while the page is read. */}
      <div className="get-bar">
        <Until
          date={perk.expires}
          after={
            <a href={perk.sourceUrl} className="btn-line">
              See official page
            </a>
          }
        >
          {perk.closed ? (
            <a href={perk.sourceUrl} className="btn-line">
              See official page
            </a>
          ) : (
            <GetIt id={perk.id} label={perk.pantry ? "Hours and official page" : undefined} />
          )}
        </Until>
      </div>
      <p className="flex flex-wrap gap-2 empty:hidden">
        <SuggestButton perk={perk.name} />
        <SuggestButton label="Report a problem" perk={perk.name} report />
      </p>
      <MoreLikeThis id={perk.id} />
    </main>
  );
}

function Bullets({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h2 className="group-title mb-2">{title}</h2>
      <ul className="list-disc space-y-1 pl-5">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </section>
  );
}
