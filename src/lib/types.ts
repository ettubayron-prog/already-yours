import type { CollegeId } from "@/data/colleges";

// This order is both the chip order and the default sort order of the list.
export const CATEGORIES = [
  "Money & careers",
  "Food",
  "Software",
  "Health",
  "Transit",
  "Research & academic",
  "Museums & culture",
  "Laptops",
  "Family, ID and legal help",
] as const;

export type Category = (typeof CATEGORIES)[number];
export type { CollegeId };

export type Perk = {
  id: string;
  name: string;
  category: Category;
  colleges: "all" | CollegeId[];
  limited?: boolean; // only some students qualify (age, income, returning adults): sorts after the rest
  anyCuny?: boolean; // based at one campus but open to any CUNY student
  replaces?: string; // id of a general perk hidden when this college is selected
  cost: "free" | "discount" | "paid" | "grant" | "unlisted"; // unlisted: no price claim
  freeUntil?: string; // YYYY-MM-DD, last day the source says it is free; shown only until then
  top?: boolean; // first in its group
  also?: Category[]; // listed in these groups too
  closed?: boolean; // closed or reopening later: listed under "Coming back soon"
  reopens?: string; // YYYY-MM-DD the official page gives for a closed perk; a person reopens it
  value: string; // shown large on the card, taken from the verified description
  price?: string; // normal public price, shown struck through on perk pages
  priceSource?: string; // https page that states price or valueUsd
  valueUsd?: number; // dollar figure exactly as the source states it; feeds the "unlocked" total
  period?: "year" | "month" | "once"; // how often valueUsd is charged; required with it
  emoji: string; // unique per perk
  keywords?: string; // comma-separated words students search for
  openToAll?: boolean; // city or museum offer, not provided by CUNY
  blurb: string; // short description on the perk page, 6 words max
  tag?: string; // the one short condition shown on the card
  eligibility?: string[]; // conditions stated by the source, one short bullet each
  expires?: string; // YYYY-MM-DD, only when the source states an end date
  summary: string; // one line
  hours?: string; // opening or pickup hours, shown apart from the steps
  phone?: string; // "212-555-0100", only as printed for this service on an official page
  pantry?: boolean; // food pantry: winter notice, and the button says where the hours are
  winterNote?: string; // what the source says changes in winter session
  gets?: string[]; // exactly what the student receives
  keep?: string[]; // what the source says you must do to keep it
  ends?: string[]; // what ends it or costs you: lost benefits, fees, holds, taxes
  nothingToKeep?: boolean; // internal: no rule exists, so the section stays hidden
  atCollege?: Partial<Record<CollegeId, string[]>>; // rules that differ by college
  moreSources?: string[]; // other official https pages the text comes from
  howToClaim: string[];
  sourceUrl: string; // https only
  addedOn: string; // YYYY-MM-DD, the day the perk entered this list
  remind?: string; // YYYY-MM-DD to check back, from a month or season the source names
  lastVerified: string; // YYYY-MM-DD, the day the source page was opened
};
