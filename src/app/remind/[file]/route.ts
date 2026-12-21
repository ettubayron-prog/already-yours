import { PERKS } from "@/data/perks";
import { SITE_URL } from "@/lib/config";
import { reminderIcs } from "@/lib/ics";

// Written to static .ics files at build time.
export const dynamic = "force-static";
export const dynamicParams = false;

const dated = PERKS.flatMap((p) => (p.remind ? [{ ...p, remind: p.remind }] : []));

export function generateStaticParams() {
  return dated.map((p) => ({ file: `${p.id}.ics` }));
}

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const perk = dated.find((p) => `${p.id}.ics` === file)!;
  return new Response(reminderIcs(perk, `${SITE_URL}/perks/${perk.id}`), { headers: { "content-type": "text/calendar; charset=utf-8" } });
}
