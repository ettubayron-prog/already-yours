import type { Category, Perk } from "./types";

const has = (p: Perk, word: string) => !!p.keywords?.includes(word);
const MONEY = ["nyc-free-tax-prep", "cuny-snap-help", "cuny-resource-centers", "fair-fares-half-price-transit", "hostos-financial-empowerment-center", "cuny-asap", "cuny-ace", "cuny-transfer-fee-waiver"];
const JOBS = ["cuny-career-launch", "cuny-spring-forward", "york-handshake-career-platform", "hostos-suited-for-success", "lehman-career-closet", "github-student-developer-pack", "linkedin-learning"];

export const NEEDS = [
  { id: "food", label: "Food", match: (p: Perk) => p.category === "Food" },
  { id: "money", label: "Money help", match: (p: Perk) => p.cost === "grant" || MONEY.includes(p.id) },
  { id: "laptop", label: "A laptop", match: (p: Perk) => has(p, "laptop") },
  { id: "job", label: "A job", match: (p: Perk) => p.cost === "paid" || JOBS.includes(p.id) },
  { id: "talk", label: "Someone to talk to", match: (p: Perk) => p.category === "Health" },
  { id: "fun", label: "Free things to do", match: (p: Perk) => p.category === "Museums & culture" && p.cost === "free" },
] as const;

export type NeedId = (typeof NEEDS)[number]["id"];

// Food and money first so museums never bury them.
const ORDER: Category[] = ["Food", "Money & careers", "Software", "Health", "Transit", "Research & academic", "Laptops", "Family, ID and legal help", "Museums & culture"];

// A group of 6 or fewer is shown whole; a longer one starts with 4.
export const shownCount = (total: number): number => (total <= 6 ? total : 4);

export const byCategory = (perks: Perk[]) =>
  ORDER.map((category) => ({
    category,
    perks: perks.filter((p) => p.category === category || p.also?.includes(category)).sort((a, b) => Number(!!b.top) - Number(!!a.top)),
  })).filter((g) => g.perks.length);

const PICKS = ["wsj-academic-pass", "nyt-digital-pass", "cuny-library-databases", "linkedin-learning", "911-museum-free-cuny"];
export const topPicks = (perks: Perk[]): Perk[] => PICKS.flatMap((id) => perks.filter((p) => p.id === id));
// The home page opens with the first two: each has a sourced yearly price, so the headline total is real.
export const headlinePerks = (perks: Perk[]): Perk[] => topPicks(perks).slice(0, 2);

// Counseling, crisis and emergency money: claiming these gets no celebration.
export const isSensitive = (p: Perk): boolean => p.category === "Health" || p.cost === "grant" || has(p, "emergency");
