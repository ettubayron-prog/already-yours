import { readdirSync, readFileSync, statSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { makeT } from "@/lib/i18n";
import { searchPerks, withTranslation } from "@/lib/search";
import { codeStrings, displayStrings } from "@/lib/strings";
import { DEADLINES } from "./deadlines";
import { ES } from "./es";
import { PERKS } from "./perks";

const sources = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = `${dir}/${f}`;
    if (statSync(p).isDirectory()) return sources(p);
    return /\.tsx?$/.test(f) && !/\.test\./.test(f) ? [readFileSync(p, "utf8")] : [];
  });

const english = displayStrings(PERKS, DEADLINES, sources("src"));

// Whole words, accents included.
const words = (list: string, flags = "gu") => new RegExp(`(?<![\\p{L}])(?:${list})(?![\\p{L}])`, flags);
const found = (text: string, groups: RegExp[]) => groups.flatMap((g, i) => (text.match(g) ? [i] : []));
const all = (text: string, pattern: RegExp) => (text.match(pattern) ?? []).sort();

const MONTHS: [string, string][] = [["January|Jan", "enero"], ["February|Feb", "febrero"], ["March", "marzo"], ["April", "abril"], ["June", "junio"], ["July", "julio"], ["August|Aug", "agosto"], ["September|Sept", "septiembre"], ["October|Oct", "octubre"], ["November|Nov", "noviembre"], ["December|Dec", "diciembre"]];
const DAYS: [string, string][] = [["Mondays?|Mon", "[Ll]unes|[Ll]un"], ["Tuesdays?|Tue", "[Mm]artes|(?<!de )[Mm]ar"], ["Wednesdays?|Wed", "[Mm]iércoles|[Mm]ié"], ["Thursdays?|Thu", "[Jj]ueves|[Jj]ue"], ["Fridays?|Fri", "[Vv]iernes|[Vv]ie"], ["Saturdays?|Sat", "[Ss]ábados?|[Ss]áb"], ["Sundays?|Sun", "[Dd]omingos?|[Dd]om"]];

// Numbers, prices, times, phone numbers, emails and web addresses. A Spanish sentence may move them, not change them.
const facts = (text: string) => ({
  numbers: all(text, /\$?\d+(?:[.,:]\d+)*%?\+?/g),
  links: all(text, /[\w.+-]+@[\w-]+(?:\.[\w-]+)+|(?:[\w-]+\.)+(?:com|org|edu|gov|net)(?:\/[\w/.-]*[\w/])?/g),
  slots: all(text, /\{\w+\}/g),
});

describe("Spanish", () => {
  it("reads a whole sentence out of the code, commas and blanks included", () => {
    expect(codeStrings('t("Checked on or after {date}, {year}.", { date, year })')).toEqual(["Checked on or after {date}, {year}."]);
    expect(codeStrings('t(n === 1 ? ", {n} perk" : ", {n} perks", { n })')).toEqual([", {n} perk", ", {n} perks"]);
  });

  it("has a version of every sentence the site shows", () => {
    expect(english.filter((s) => !ES[s])).toEqual([]);
  });

  it("has no leftover translation of a sentence that changed or went away", () => {
    const shown = new Set(english);
    expect(Object.keys(ES).filter((s) => !shown.has(s))).toEqual([]);
  });

  it("keeps every number, price, link and blank", () => {
    const wrong = Object.entries(ES).filter(([en, es]) => JSON.stringify(facts(en)) !== JSON.stringify(facts(es)));
    expect(wrong).toEqual([]);
  });

  it("keeps every month and weekday", () => {
    const wrong = Object.entries(ES).filter(
      ([en, es]) =>
        `${found(en, MONTHS.map(([m]) => words(m, "u")))}|${found(en, DAYS.map(([d]) => words(d, "u")))}` !==
        `${found(es, MONTHS.map(([, m]) => words(m, "iu")))}|${found(es, DAYS.map(([, d]) => words(d, "u")))}`,
    );
    expect(wrong).toEqual([]);
  });

  // Catches a translation filed under the wrong sentence, which no number check can see.
  it("keeps a short label short", () => {
    expect(Object.entries(ES).filter(([en, es]) => es.length > en.length * 2 + 12)).toEqual([]);
  });

  it("names the same colleges and programs", () => {
    const names = words("CUNY|BMCC|Baruch|Hunter|Queens College|Queensborough|Kingsborough|Brooklyn College|City College|City Tech|John Jay|LaGuardia|Lehman|Hostos|Guttman|Medgar Evers|IDNYC|SNAP|FAFSA|ASAP|OMNY|MetroCard|Career Launch|Spring Forward|Fair Fares|Reconnect");
    const named = (text: string) => [...new Set(all(text, names))].join();
    expect(Object.entries(ES).filter(([en, es]) => named(en) !== named(es))).toEqual([]);
  });

  it("never says something opened when it is only set to", () => {
    for (const { label } of DEADLINES) if (label.includes("set to")) expect(ES[label]).toMatch(/prevista/);
  });

  it("has no em dashes", () => {
    expect(Object.values(ES).filter((s) => s.includes("—"))).toEqual([]);
  });

  it("is what the Spanish pages search", () => {
    const pool = withTranslation(PERKS, makeT(ES));
    const top = (q: string) => searchPerks(pool, q, "").filter((p) => !p.closed).slice(0, 3).map((p) => p.id);
    expect(top("abogado")).toContain("cuny-citizenship-now");
    expect(top("guardería")).toContain("cuny-child-care");
    expect(top("cupones de alimentos")).toContain("cuny-snap-help");
    expect(top("ropa para entrevista")).toContain("hostos-suited-for-success");
    expect(top("tarjeta de identificación")).toContain("idnyc");
  });
});
