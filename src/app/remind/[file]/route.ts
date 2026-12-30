import { DEADLINES } from "@/data/deadlines";
import { PERKS } from "@/data/perks";
import { SITE_URL } from "@/lib/config";
import { localePath } from "@/lib/i18n";
import { deadlineIcs, reminderIcs } from "@/lib/ics";
import { serverT } from "@/lib/server-t";

// Written to static .ics files at build time.
export const dynamic = "force-static";
export const dynamicParams = false;

const dated = PERKS.flatMap((p) => (p.remind ? [{ ...p, remind: p.remind }] : []));

// Every reminder twice: "<name>.ics" in English and "<name>.es.ics" in Spanish.
const names = [...dated.map((p) => p.id), ...DEADLINES.map((d) => `deadline-${d.id}`)];

export function generateStaticParams() {
  return names.flatMap((name) => [{ file: `${name}.ics` }, { file: `${name}.es.ics` }]);
}

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const lang = file.endsWith(".es.ics") ? "es" : "en";
  const name = file.replace(/(\.es)?\.ics$/, "");
  const t = serverT(lang);
  const deadline = DEADLINES.find((d) => `deadline-${d.id}` === name);
  const perk = dated.find((p) => p.id === name);
  const body = deadline
    ? deadlineIcs({ ...deadline, label: t(deadline.label) }, deadline.sourceUrl)
    : reminderIcs(perk!, `${SITE_URL}${localePath(lang, `/perks/${perk!.id}`)}`, t);
  return new Response(body, { headers: { "content-type": "text/calendar; charset=utf-8" } });
}
