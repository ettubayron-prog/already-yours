// Press screenshots of the live site, written to public/press/. Run by .github/workflows/screenshots.yml.
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const SITE = process.env.SITE ?? "https://alreadyyours.vercel.app";
await mkdir("public/press", { recursive: true });
const browser = await chromium.launch();

async function shot(file, college) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce", deviceScaleFactor: 2 });
  // These visits must not count as real ones.
  await context.route("**/_vercel/insights/**", (route) => route.abort());
  const page = await context.newPage();
  if (college) await page.addInitScript((c) => localStorage.setItem("college", c), college);
  const response = await page.goto(SITE, { waitUntil: "networkidle" });
  if (!response?.ok()) throw new Error(`${SITE} answered ${response?.status()}`);
  if (college) await page.getByRole("heading", { name: /^All \d+ perks$/ }).evaluate((el) => el.scrollIntoView());
  await page.screenshot({ path: `public/press/${file}` });
  await context.close();
}

await shot("home-390.png");
await shot("bmcc-list-390.png", "bmcc");
await browser.close();
