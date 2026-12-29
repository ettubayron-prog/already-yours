// Press screenshots of the live site, written to public/press/. Run by .github/workflows/screenshots.yml.
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const SITE = process.env.SITE ?? "https://alreadyyours.vercel.app";

// One line in the Actions summary that says what went wrong, instead of a hang or a bare stack.
function fail(error) {
  console.log(`::error title=Press screenshots failed::${SITE}: ${String(error.message ?? error).split("\n")[0]}`);
  process.exit(1);
}

async function shot(browser, file, college) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce", deviceScaleFactor: 2 });
  context.setDefaultTimeout(30_000);
  // These visits must not count as real ones.
  await context.route("**/_vercel/insights/**", (route) => route.abort());
  const page = await context.newPage();
  if (college) await page.addInitScript((c) => localStorage.setItem("college", c), college);
  const response = await page.goto(SITE, { waitUntil: "networkidle" });
  if (!response?.ok()) throw new Error(`the site answered ${response?.status()}`);
  if (process.platform === "linux") await page.addStyleTag({ content: "body, button, input, select { font-family: Inter, sans-serif !important; }" });
  await page.evaluate(() => document.fonts.ready);
  if (college) await page.getByRole("heading", { name: /^All \d+ perks$/ }).evaluate((el) => el.scrollIntoView());
  await page.screenshot({ path: `public/press/${file}` });
  await context.close();
}

try {
  await mkdir("public/press", { recursive: true });
  const browser = await chromium.launch();
  await shot(browser, "home-390.png");
  await shot(browser, "bmcc-list-390.png", "bmcc");
  await browser.close();
} catch (error) {
  fail(error);
}
