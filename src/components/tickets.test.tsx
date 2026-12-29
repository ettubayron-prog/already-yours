import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { PERKS } from "@/data/perks";
import PerkCard from "./PerkCard";
import PerkList from "./PerkList";

// What a screen reader hears: the markup without hidden parts, tags stripped.
const heard = (html: string) =>
  html
    .replace(/<(\w+)[^>]*aria-hidden="true"[^>]*>.*?<\/\1>/g, "")
    .replace(/<[^>]+>/g, " ")
    .replaceAll("&amp;", "&")
    .replace(/\s+/g, " ")
    .trim();
const count = (text: string, part: string) => text.split(part).length - 1;

describe("a ticket read aloud", () => {
  const perk = PERKS.find((p) => p.id === "wsj-academic-pass")!;
  const html = renderToStaticMarkup(<PerkCard perk={perk} />);
  it("says the name once in the text, and once as the checkbox name", () => {
    expect(count(heard(html), perk.name)).toBe(1);
    expect(html).toContain(`aria-label="Got it? ${perk.name}"`);
  });
  it("leaves the category to the group heading", () => expect(heard(html)).not.toContain(perk.category));
  it("says the normal price once, after what you pay", () => {
    expect(count(heard(html), perk.price!)).toBe(1);
    expect(heard(html)).toContain(`${perk.value} , normally ${perk.price}`);
  });
});

describe("a price is said once", () => {
  it("never repeats the normal price inside what you pay", () => {
    for (const p of PERKS) if (p.price) expect(p.value, p.id).not.toContain(p.price.replace(/\/.*/, ""));
  });
});

describe("the first screen", () => {
  const html = renderToStaticMarkup(
    <PerkList>
      <h1>headline</h1>
    </PerkList>,
  );
  const first = html.slice(0, html.indexOf("</header>"));
  it("puts Food and Money help before the newspaper ticket", () => {
    expect(first.indexOf(">Food<")).toBeGreaterThan(0);
    expect(first.indexOf(">Food<")).toBeLessThan(first.indexOf("Wall Street Journal"));
    expect(first.indexOf(">Money help<")).toBeLessThan(first.indexOf("Wall Street Journal"));
  });
  it("says what the box is for, right under the first ticket", () =>
    expect(first.slice(first.indexOf("Wall Street Journal"))).toContain("Already have it? Check the box."));
});
