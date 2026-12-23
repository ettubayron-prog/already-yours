import Link from "next/link";
import type { Perk } from "@/lib/types";
import ClaimedCheckbox from "./ClaimedCheckbox";
import NewBadge from "./NewBadge";

const COST: Record<Perk["cost"], string> = { free: "Free", paid: "Paid", grant: "Grant", discount: "Discount" };

// Every perk is a ticket: name, value and condition on the body, the claim control on the stub.
export default function PerkCard({ perk, hidden }: { perk: Perk; hidden?: boolean }) {
  const label = COST[perk.cost];
  // "Free loan" already says Free; "$20/hr" still needs Paid.
  const showLabel = !perk.value.startsWith(label);
  return (
    <li className="ticket" hidden={hidden}>
      <Link href={`/perks/${perk.id}`} className="ticket-body">
        <span className="sr-only">{perk.category}: </span>
        <span className="ticket-name">
          {perk.name}
          <NewBadge perk={perk} />
        </span>
        <span className="ticket-value">
          {perk.value}
          {showLabel && <span className="ticket-cost"> · {label}</span>}
        </span>
        <span className="ticket-note">{perk.blurb}</span>
        {perk.tag && <span className="ticket-tag">{perk.tag}</span>}
      </Link>
      <div className="ticket-stub">
        <ClaimedCheckbox id={perk.id} name={perk.name} compact />
      </div>
    </li>
  );
}
