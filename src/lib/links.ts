export type Result = { status?: number; error?: string };

// Only answers that say the page is gone count as broken. Some CUNY sites block bots, so 403s and timeouts need a person.
export function classify({ status, error }: Result): "ok" | "broken" | "check" {
  if (status === 404 || status === 410 || error === "ENOTFOUND") return "broken";
  return status && status < 400 ? "ok" : "check";
}

// Perks nobody has re-read in over 35 days. lastVerified is only ever changed by a person.
export const overdue = (perks: { id: string; lastVerified: string }[], today: string) =>
  perks.filter((p) => (Date.parse(today) - Date.parse(p.lastVerified)) / 86_400_000 > 35);

// Closed perks whose reopening date is a week away or already past. A person reopens them, never this.
export const reopening = (perks: { id: string; closed?: boolean; reopens?: string }[], today: string) =>
  perks.filter((p) => p.closed && p.reopens && (Date.parse(p.reopens) - Date.parse(today)) / 86_400_000 <= 7);

// Offers and deadlines that ran out, or will within two weeks: a person updates or removes them.
export const ending = <T extends { last: string }>(items: T[], today: string): T[] =>
  items.filter((x) => (Date.parse(x.last) - Date.parse(today)) / 86_400_000 <= 14);

export function report(results: (Result & { url: string; ids: string[] })[], late: { id: string; lastVerified: string }[] = [], soon: { id: string; reopens?: string }[] = [], over: { id: string; last: string }[] = [], today = "") {
  const lines = (kind: "broken" | "check") =>
    results.filter((r) => classify(r) === kind).map((r) => `- ${r.url} (${r.status ?? r.error}): ${r.ids.join(", ")}`);
  const broken = lines("broken");
  const check = lines("check");
  const body = [
    broken.length ? `## Broken\n${broken.join("\n")}` : "No broken links.",
    check.length ? `## Check by hand\nThese blocked the checker or timed out.\n${check.join("\n")}` : "",
    late.length ? `## Overdue\nNot checked by a person in over 35 days.\n${late.map((p) => `- ${p.id} (last checked ${p.lastVerified})`).join("\n")}` : "",
    soon.length ? `## Reopening\nOpen the official page. If it is open again, remove \`closed\` and \`reopens\`.\n${soon.map((p) => `- ${p.id} (${p.reopens})`).join("\n")}` : "",
    over.length ? `## Expired or ending within 14 days\nThe site hides these by itself. Update or remove them.\n${over.map((x) => `- ${x.id} (${x.last < today ? "ended" : "ends"} ${x.last})`).join("\n")}` : "",
  ].filter(Boolean).join("\n\n");
  return { broken: broken.length, overdue: late.length, reopening: soon.length, ending: over.length, body };
}
