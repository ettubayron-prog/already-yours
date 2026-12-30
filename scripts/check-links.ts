// Checks every sourceUrl. Writes link-report.md and, in Actions, sets `broken` (dead links), `overdue` (old checks), `reopening` and `ending`.
import { appendFileSync, writeFileSync } from "node:fs";
import { DEADLINES } from "../src/data/deadlines";
import { PERKS } from "../src/data/perks";
import { nyDay } from "../src/lib/dates";
import { ending, overdue, reopening, report, type Result } from "../src/lib/links";

async function check(url: string): Promise<Result> {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(20_000), headers: { "user-agent": "Mozilla/5.0 (link check)", accept: "text/html" } });
    await res.body?.cancel();
    return { status: res.status };
  } catch (e) {
    const err = e as Error & { cause?: { code?: string } };
    return { error: err.cause?.code ?? err.name };
  }
}

async function main() {
  const urls = [...new Set(PERKS.map((p) => p.sourceUrl))];
  const results = [];
  // A few at a time, to be polite to the sites.
  for (let i = 0; i < urls.length; i += 5)
    results.push(...(await Promise.all(urls.slice(i, i + 5).map(async (url) => ({ url, ids: PERKS.filter((p) => p.sourceUrl === url).map((p) => p.id), ...(await check(url)) })))));

  const today = nyDay(new Date());
  const dated = [
    ...PERKS.flatMap((p) => (p.expires ? [{ id: p.id, last: p.expires }] : [])),
    ...PERKS.flatMap((p) => (p.freeUntil ? [{ id: `${p.id} (free period)`, last: p.freeUntil }] : [])),
    ...DEADLINES.map((d) => ({ id: `deadline ${d.id}`, last: d.date })),
  ];
  const { broken, overdue: late, reopening: soon, ending: over, body } = report(results, overdue(PERKS, today), reopening(PERKS, today), ending(dated, today), today);
  writeFileSync("link-report.md", body + "\n");
  console.log(body);
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `broken=${broken}\noverdue=${late}\nreopening=${soon}\nending=${over}\n`);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, body + "\n");
}

void main();
