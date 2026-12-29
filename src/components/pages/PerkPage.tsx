import Link from "next/link";
import { ViewTransition } from "react";
import BoxHint from "@/components/BoxHint";
import ClaimedCheckbox from "@/components/ClaimedCheckbox";
import { Breadcrumbs } from "@/components/JsonLd";
import WhoCanGet from "@/components/WhoCanGet";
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
import { localePath, type Lang } from "@/lib/i18n";
import { shareText, yearlyTotal } from "@/lib/personal";
import { serverT } from "@/lib/server-t";
import type { Perk } from "@/lib/types";

// "Room S-230" must not break at its hyphen.
const keepRooms = (text: string) =>
  text.split(/((?:Room|salón|sala) [\w.-]*\w)/i).map((part, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part));

export default function PerkPage({ perk, lang }: { perk: Perk; lang: Lang }) {
  const t = serverT(lang);
  const to = (path: string) => localePath(lang, path);
  const who = perk.eligibility ?? [perk.tag ?? "CUNY students"];
  const day = (iso: string) => shortDate(iso, lang);
  return (
    <main className="page perk-page space-y-8">
      <Breadcrumbs lang={lang} name={t(perk.name)} path={`/perks/${perk.id}`} />
      <Link href={to("/")} className="link">
        {t("Back to all perks")}
      </Link>
      <div>
      <ViewTransition name={`ticket-${perk.id}`}>
      <header className="ticket">
        <div className="ticket-body py-6">
          <p className="ticket-tag">{t(perk.category)}</p>
          <h1 className="page-title">
            {t(perk.name)}
            <NewBadge perk={perk} />
          </h1>
          <p className="muted">{t(perk.blurb)}</p>
          <p className="ticket-value mt-2">
            {perk.price && (
              <>
                <s aria-hidden="true" className="was">{t(perk.price)}</s>{" "}
              </>
            )}
            {t(perk.value)}
            {perk.price && <span className="sr-only">{t(", normally {price}", { price: t(perk.price) })}</span>}
          </p>
        </div>
        <div className="ticket-stub">
          <ClaimedCheckbox id={perk.id} name={t(perk.name)} compact />
        </div>
      </header>
      </ViewTransition>
      {!perk.closed && <BoxHint />}
      </div>
      <div className="space-y-2">
        <p className="text-xl leading-snug">{t(perk.summary)}</p>
        {perk.freeUntil && <FreeUntil date={perk.freeUntil} className="flex font-bold" withAfter />}
        {perk.expires && <Until date={perk.expires} after={<p className="font-bold">{t("This ended on {date}. Check the official page.", { date: day(perk.expires) })}</p>} />}
        {perk.period === "month" && <p className="muted">{t("That's ${n} a year you don't pay.", { n: yearlyTotal([perk]) })}</p>}
        {perk.closed && (
          <p className="font-bold">{perk.reopens ? <Opening date={perk.reopens} className="" onPage /> : t("Not open right now.")}</p>
        )}
        {perk.closed && perk.category === "Food" && (
          <div>
            <p>{t("Need food right now? These pantries take any CUNY student:")}</p>
            <ul>
              {PERKS.filter((p) => p.pantry && p.anyCuny && !p.closed).map((p) => (
                <Until key={p.id} date={p.expires}>
                  <li>
                    <Link href={to(`/perks/${p.id}`)} className="link">
                      {t(p.name)}
                      {p.hours && `, ${t(p.hours)}`}
                    </Link>
                  </li>
                </Until>
              ))}
            </ul>
          </div>
        )}
      </div>
      {perk.pantry && <WinterNotice extra={perk.winterNote} />}
      {perk.gets && <Bullets title={t("What you get")} items={perk.gets.map((i) => t(i))} />}
      {who.length > 0 && <WhoCanGet title={t("Who can get it")} items={who.map((i) => t(i))} />}
      <section>
        <h2 className="group-title mb-2">{t("How to get it")}</h2>
        <ol className="list-decimal space-y-2 pl-6 wrap-break-word">
          {perk.howToClaim.map((i) => (
            <li key={i}>{keepRooms(t(i))}</li>
          ))}
        </ol>
        {perk.hours && (
          <p className="mt-2">
            <b>{t("Hours:")}</b> {keepRooms(t(perk.hours))}
          </p>
        )}
        {perk.phone && (
          <a href={`tel:+1${perk.phone.replaceAll("-", "")}`} className="link">
            {t("Call {phone}", { phone: perk.phone })}
          </a>
        )}
      </section>
      {perk.keep && <Bullets title={t("How to keep it")} items={perk.keep.map((i) => t(i))} />}
      {perk.ends && <Bullets title={t("What ends it or costs you")} items={perk.ends.map((i) => t(i))} />}
      {perk.atCollege && <CollegeRules rules={perk.atCollege} />}
      <section>
        <h2 className="group-title mb-2">{t("Official source")}</h2>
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
          {t("Checked {date}.", { date: day(perk.lastVerified) })}
          {perk.expires && (
            <Until date={perk.expires} after={<> {t("Ended {date}.", { date: day(perk.expires) })}</>}>
              {" "}
              {t("Expires {date}.", { date: day(perk.expires) })}
            </Until>
          )}
        </p>
      </section>
      <ShareButton text={shareText(perk, t)} url={`${SITE_URL}${to(`/perks/${perk.id}`)}`} />
      {perk.remind && (
        <Until date={perk.remind}>
          <div className="space-y-1">
            <a href={`/remind/${perk.id}${lang === "es" ? ".es" : ""}.ics`} download className="btn-line">
              {t("Remind me")}
            </a>
            <p className="muted">{t("Adds a calendar note on {date}, {year} to check if applications opened.", { date: day(perk.remind), year: perk.remind.slice(0, 4) })}</p>
          </div>
        </Until>
      )}
      {/* Sticks to the bottom of a phone screen while the page is read. */}
      <div className="get-bar">
        <Until
          date={perk.expires}
          after={
            <a href={perk.sourceUrl} className="btn-line">
              {t("See official page")}
            </a>
          }
        >
          {perk.closed ? (
            <a href={perk.sourceUrl} className="btn-line">
              {t("See official page")}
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
