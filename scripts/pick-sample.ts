import { fileURLToPath } from "node:url";
import { PERKS } from "../src/data/perks";

export function pickSample<T>(items: T[], n: number, rand: () => number = Math.random): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, n);
}

// CLI: print a random sample of full perk objects as JSON (only when run directly).
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const n = Math.max(10, Math.ceil(PERKS.length * 0.3));
  console.log(JSON.stringify(pickSample(PERKS, n), null, 2));
}
