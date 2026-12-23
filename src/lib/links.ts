export type Result = { status?: number; error?: string };

// Only answers that say the page is gone count as broken. Some CUNY sites block bots, so 403s and timeouts need a person.
export function classify({ status, error }: Result): "ok" | "broken" | "check" {
  if (status === 404 || status === 410 || error === "ENOTFOUND") return "broken";
  return status && status < 400 ? "ok" : "check";
}

export function report(results: (Result & { url: string; ids: string[] })[]) {
  const lines = (kind: "broken" | "check") =>
    results.filter((r) => classify(r) === kind).map((r) => `- ${r.url} (${r.status ?? r.error}): ${r.ids.join(", ")}`);
  const broken = lines("broken");
  const check = lines("check");
  const body = [
    broken.length ? `## Broken\n${broken.join("\n")}` : "No broken links.",
    check.length ? `## Check by hand\nThese blocked the checker or timed out.\n${check.join("\n")}` : "",
  ].filter(Boolean).join("\n\n");
  return { broken: broken.length, body };
}
