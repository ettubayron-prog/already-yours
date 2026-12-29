import { COLLEGES } from "../data/colleges";
import { CATEGORIES, type Perk } from "./types";
import { isRealUrl } from "./config";

const ID_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const isDate = (d: unknown): d is string =>
  typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d) && !isNaN(Date.parse(d)) && new Date(d).toISOString().startsWith(d);
const blank = (s: unknown) => typeof s !== "string" || s.trim() === "";

const PROGRAMS = ["cuny-asap", "cuny-ace", "fair-fares-half-price-transit", "cuny-snap-help", "cuny-child-care"];

export function validatePerks(
  perks: Perk[],
  portfolioUrl: string,
  today: string = new Date().toISOString().slice(0, 10),
): string[] {
  const errors: string[] = [];
  const seen = new Set<string>();
  const collegeIds = new Set<string>(COLLEGES.map((c) => c.id));

  for (const p of perks) {
    const e = (msg: string) => errors.push(`${p.id}: ${msg}`);
    if (seen.has(p.id)) e("duplicate id");
    seen.add(p.id);
    if (!ID_RE.test(p.id)) e("id must be lowercase letters, digits and single hyphens");
    if (blank(p.name)) e("name is empty");
    if (!(CATEGORIES as readonly string[]).includes(p.category)) e(`unknown category "${p.category}"`);
    if (p.colleges !== "all") {
      for (const c of p.colleges) if (!collegeIds.has(c)) e(`unknown college id "${c}"`);
    }
    if (blank(p.summary)) e("summary is empty");
    if (blank(p.blurb) || p.blurb.trim().split(/\s+/).length > 6) e("blurb must be 1 to 6 words");
    if (!["free", "discount", "paid", "grant", "unlisted"].includes(p.cost)) e("cost must be free, discount, paid, grant or unlisted");
    if (p.replaces && !perks.some((o) => o.id === p.replaces)) e(`replaces unknown perk "${p.replaces}"`);
    if (blank(p.value) || p.value.length > 16) e("value must be 1 to 16 characters");
    if (blank(p.emoji) || perks.some((o) => o !== p && o.emoji === p.emoji)) e("emoji must be set and unique");
    if (p.tag !== undefined && blank(p.tag)) e("tag is empty (omit it instead)");
    if (!p.howToClaim.length || p.howToClaim.some(blank)) e("howToClaim is empty");
    if (p.eligibility && (!p.eligibility.length || p.eligibility.some(blank))) e("eligibility is empty (omit it instead)");
    if (!p.sourceUrl?.startsWith("https://")) e("sourceUrl must start with https://");
    if (p.priceSource !== undefined && !p.priceSource.startsWith("https://")) e("priceSource must start with https://");
    if (p.price !== undefined && !p.priceSource) e("price needs a priceSource");
    if (p.valueUsd !== undefined && !(p.valueUsd > 0 && p.priceSource)) e("valueUsd must be above 0 and have a priceSource");
    if (p.valueUsd !== undefined ? !["year", "month", "once"].includes(p.period!) : p.period !== undefined) e('period must be "year", "month" or "once", and only set with valueUsd');
    if (!isDate(p.addedOn)) e(`addedOn "${p.addedOn}" is not a valid YYYY-MM-DD date`);
    if (p.remind !== undefined && !isDate(p.remind)) e(`remind "${p.remind}" is not a valid YYYY-MM-DD date`);
    if (p.phone !== undefined && !/^\d{3}-\d{3}-\d{4}$/.test(p.phone)) e(`phone "${p.phone}" must look like 212-555-0100`);
    if (p.freeUntil !== undefined && !(p.cost === "unlisted" && isDate(p.freeUntil))) e("freeUntil must be a YYYY-MM-DD date on an unlisted perk");
    for (const c of p.also ?? []) if (c === p.category || !(CATEGORIES as readonly string[]).includes(c)) e(`bad extra category "${c}"`);
    // Money, loans and programs must say what you get and how to keep it (or that nothing is stated).
    if ((p.cost === "grant" || p.cost === "paid" || /loan/i.test(p.value) || PROGRAMS.includes(p.id)) && !(p.gets && (p.keep || p.nothingToKeep))) e("needs gets, and keep or nothingToKeep");
    if (p.keep && p.nothingToKeep) e("has both keep and nothingToKeep");
    for (const list of [p.gets, p.keep, p.ends]) if (list && (!list.length || list.some(blank))) e("gets, keep and ends need text (omit them instead)");
    for (const u of p.moreSources ?? []) if (!u.startsWith("https://")) e("moreSources must be https");
    const links = [p.sourceUrl, ...(p.moreSources ?? [])].map((u) => u.replace(/\/$/, ""));
    if (new Set(links).size !== links.length) e("lists a source link twice");
    for (const [c, lines] of Object.entries(p.atCollege ?? {})) if (!(p.colleges as string[]).includes(c) || !lines.length || lines.some(blank)) e(`bad college rules for "${c}"`);
    if (p.reopens !== undefined && !(p.closed && isDate(p.reopens))) e("reopens must be a YYYY-MM-DD date on a closed perk");
    if (!isDate(p.lastVerified)) e(`lastVerified "${p.lastVerified}" is not a valid YYYY-MM-DD date`);
    if (p.expires !== undefined) {
      if (!isDate(p.expires)) e(`expires "${p.expires}" is not a valid YYYY-MM-DD date`);
      else if (p.expires < today) e(`expired on ${p.expires}`);
    }
  }
  if (!isRealUrl(portfolioUrl)) errors.push("PORTFOLIO_URL is still a placeholder; set a real https:// URL in src/lib/config.ts");
  return errors;
}
