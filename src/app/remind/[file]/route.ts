import { DEADLINES } from "@/data/deadlines";
import { PERKS } from "@/data/perks";
import { SITE_URL } from "@/lib/config";
import { deadlineIcs, reminderIcs } from "@/lib/ics";

// Written to static .ics files at build time.
export const dynamic = "force-static";
export const dynamicParams = false;

const dated = PERKS.flatMap((p) => (p.remind ? [{ ...p, remind: p.remind }] : []));

export function generateStaticParams() {
  return [...dated.map((p) => ({ file: `${p.id}.ics` })), ...DEADLINES.map((d) => ({ file: `deadline-${d.id}.ics` }))];
}

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const deadline = DEADLINES.find((d) => `deadline-${d.id}.ics` === file);
  const perk = dated.find((p) => `${p.id}.ics` === file);
  return new Response(deadline ? deadlineIcs(deadline, deadline.sourceUrl) : reminderIcs(perk!, `${SITE_URL}/perks/${perk!.id}`), { headers: { "content-type": "text/calendar; charset=utf-8" } });
}
