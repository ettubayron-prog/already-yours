// The site has one root layout, so every page is exported as lang="en". This marks the Spanish pages as Spanish.
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

const pages = ["out/es.html", ...readdirSync("out/es", { recursive: true }).filter((f) => f.endsWith(".html")).map((f) => `out/es/${f}`)];
if (!existsSync("out/es.html") || pages.length < 2) throw new Error("No Spanish pages were exported.");

for (const page of pages) {
  const html = readFileSync(page, "utf8");
  if (!html.includes('<html lang="en"')) throw new Error(`${page}: no lang="en" to replace.`);
  writeFileSync(page, html.replace('<html lang="en"', '<html lang="es"'));
}
console.log(`OK: ${pages.length} Spanish pages marked lang="es"`);
