"use client";

import Link from "next/link";
import { ViewTransition } from "react";
import type { Perk } from "@/lib/types";
import ClaimedCheckbox from "./ClaimedCheckbox";
import FreeUntil from "./FreeUntil";
import { Opening } from "./Until";
import { useT } from "./Lang";
import { localePath } from "@/lib/i18n";

const COST: Record<Perk["cost"], string> = { free: "Free", paid: "Paid", grant: "Grant", discount: "Discount", unlisted: "" };

// Every perk is a ticket: name, value and condition on the body, the claim control on the stub.
// morph: names the ticket so it can slide on filtering and expand into its page. A name must be unique on a page.
export default function PerkCard({ perk, hidden, morph }: { perk: Perk; hidden?: boolean; morph?: boolean }) {
  const { t, lang } = useT();
  const label = COST[perk.cost];
  // "Free loan" already says Free; "$20/hr" still needs Paid.
  const showLabel = !!label && perk.cost !== "free" && !perk.value.startsWith(label) && !perk.value.endsWith(" off");
  const ticket = (
    <li className="ticket" hidden={hidden}>
      <Link href={localePath(lang, `/perks/${perk.id}`)} className="ticket-body">
        <span className="ticket-name">{t(perk.name)}</span>
        <span className="ticket-value">
          {/* Read aloud as "Free, normally $39/mo": the price is said once. */}
          {perk.price && (
            <>
              <s aria-hidden="true" className="was">{t(perk.price)}</s>{" "}
            </>
          )}
          {t(perk.value)}
          {showLabel && <span className="ticket-cost"> ·{"\u00a0"}{t(label)}</span>}
          {perk.price && <span className="sr-only">{t(", normally {price}", { price: t(perk.price) })}</span>}
        </span>
        {perk.tag && <span className="ticket-tag">{t(perk.tag)}</span>}
        {perk.closed && perk.reopens && <Opening date={perk.reopens} className="ticket-tag" />}
        {perk.freeUntil && <FreeUntil date={perk.freeUntil} className="ticket-tag" />}
      </Link>
      <div className="ticket-stub">
        <ClaimedCheckbox id={perk.id} name={t(perk.name)} compact />
      </div>
    </li>
  );
  return morph ? <ViewTransition name={`ticket-${perk.id}`}>{ticket}</ViewTransition> : ticket;
}
