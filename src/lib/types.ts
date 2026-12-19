import type { CollegeId } from "@/data/colleges";

export const CATEGORIES = [
  "Software",
  "Transit",
  "Museums & culture",
  "Health",
  "Food",
  "Research & academic",
  "Money & careers",
  "Other",
] as const;

export type Category = (typeof CATEGORIES)[number];
export type { CollegeId };

export type Perk = {
  id: string;
  name: string;
  category: Category;
  colleges: "all" | CollegeId[];
  openToAll?: boolean; // city or museum offer, not provided by CUNY
  eligibility?: string; // conditions stated by the source (full-time only, NYC residents, ...)
  expires?: string; // YYYY-MM-DD, only when the source states an end date
  summary: string;
  howToClaim: string;
  sourceUrl: string; // https only
  lastVerified: string; // YYYY-MM-DD, the day the source page was opened
};
