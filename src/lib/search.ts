import { COLLEGES, type CollegeId } from "../data/colleges";
import { PERKS } from "../data/perks";
import { filterPerks, queryWords } from "./filter";
import { NEEDS } from "./needs";
import { noAccents, SPANISH } from "./spanish";
import type { Perk } from "./types";
import type { T } from "./i18n";

// Slang, phrases and other languages, turned into words the list uses. Longer phrases come first.
const SAY: [RegExp, string][] = [
  [/\b(food stamps|cupones de comida|estampillas de comida|estampillas|cupones)\b/g, "snap"],
  [/\b(tengo hambre|i am hungry|im hungry)\b/g, "hungry"],
  [/\b(can ?t pay (my )?rent|alquiler|renta)\b/g, "rent"],
  [/\b(winter coat|coat|jacket|abrigo|ropa|clothing)\b/g, "clothes"],
  [/\b(lap top)\b/g, "laptop"],
  [/\b(compu|compus)\b/g, "laptop"],
  [/\b(free ny times|ny times|nytimes)\b/g, "nyt"],
  [/\b(periodico|periodicos|noticias)\b/g, "newspaper"],
  [/\b(im broke|broke|no money|sin dinero)\b/g, "money"],
  [/\b(depressed|depression|depresion|stressed|stress|estres|ansiedad|sad)\b/g, "therapy"],
  [/\b(suicidal|suicide|suicidio|crisis)\b/g, "crisis"],
  [/\b(abogado|abogada)\b/g, "lawyer"],
  [/\b(inmigracion|ciudadania|citizenship|papeles)\b/g, "immigration"],
  [/\b(guarderia|cuidado de ninos|babysitter|ninera)\b/g, "childcare"],
  [/\b(impuestos)\b/g, "taxes"],
  [/\b(libros)\b/g, "books"],
  [/\b(matricula|colegiatura)\b/g, "tuition"],
  [/\b(museo|museos)\b/g, "museum"],
  [/\b(date ideas|date idea)\b/g, "date"],
  [/\b(tutoria|tutorias)\b/g, "tutoring"],
  [/\b(starving)\b/g, "hungry"],
  [/\b(talk to someone|mental health|hablar con alguien|salud mental)\b/g, "therapy"],
  [/\b(bills|cuentas)\b/g, "rent"],
  [/\b(kids care|kid care|cuidado infantil)\b/g, "childcare"],
  // Words that only say "I want something": they must not be required of a perk.
  [/\b(today|hoy|necesito|necesita|quiero|busco|some|get|where|how|can|could|do|with|while|study|help|ayuda|pay|apply|cheap|someone|is|are|there|un|una|unos|unas|de|del|para|el|la|los|las|con|por|que|donde|como|mi)\b/g, " "],
];

const clean = (text: string) => {
  const plain = noAccents(text.toLowerCase()).replace(/['’]/g, "");
  const said = SAY.reduce((t, [from, to]) => t.replace(from, to), plain).replace(/\s+/g, " ").trim();
  return said || plain.trim();
};

const tokens = (s: string) => noAccents(s.toLowerCase()).split(/[^a-z0-9/]+/).filter(Boolean);

const schools = (p: Perk) => (p.colleges === "all" ? "" : COLLEGES.filter((c) => p.colleges.includes(c.id)).map((c) => `${c.name} ${c.short}`).join(" "));

// Every word the list itself uses: a typo is corrected to one of these.
const VOCAB = [
  ...new Set([
    ...PERKS.flatMap((p) => tokens([p.name, p.blurb, p.summary, p.category, p.keywords ?? "", p.cost, schools(p)].join(" "))),
    ...SPANISH.keys(),
  ]),
];

// Edits between two words, counting a swap of neighbours as one.
export function distance(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  return d[a.length][b.length];
}

// shortcut: nearest word by edit distance, first letter kept; a real spelling model is not worth it for one list.
function correct(word: string): string {
  if (word.length < 4 || VOCAB.some((v) => v.startsWith(word))) return word;
  const allowed = word.length < 7 ? 1 : 2;
  let best = word;
  let cost = allowed + 1;
  for (const v of VOCAB) {
    if (v[0] !== word[0] || Math.abs(v.length - word.length) > allowed) continue;
    const c = distance(word, v);
    if (c < cost) [best, cost] = [v, c];
  }
  return best;
}

// Where a word is found says how much the perk is about it.
const FIELDS: [number, (p: Perk) => string][] = [
  [8, (p) => p.name],
  [6, (p) => p.keywords ?? ""],
  [4, (p) => p.blurb],
  [3, (p) => p.category],
  [2, (p) => p.summary],
  [1, schools],
];

function score(p: Perk, words: string[]): number {
  let total = 0;
  for (const w of words) {
    let best = 0;
    for (const [weight, text] of FIELDS) {
      const found = tokens(text(p));
      // A whole word beats the start of one: "met" is The Met before it is "metrocard".
      if (found.includes(w)) best = Math.max(best, weight * 2);
      else if (found.some((t) => t.startsWith(w))) best = Math.max(best, weight);
    }
    total += best;
  }
  return total;
}

// What someone hungry or broke should see first, when the words alone cannot tell perks apart.
const FIRST = ["cuny-resource-centers", "cuny-snap-help", "cuny-asap", "cuny-ace", "fair-fares-half-price-transit"];

export function searchPerks(perks: Perk[], text: string, college: CollegeId | ""): Perk[] {
  const find = (t: string) => filterPerks(perks, { text: t, category: "", college });
  if (!text.trim()) return find("");
  let said = clean(text);
  let found = find(said);
  if (!found.length) {
    said = clean(said.split(" ").map(correct).join(" "));
    found = find(said);
  }
  if (!found.some((p) => !p.closed)) {
    // No open perk has every word: show the ones that have the most of them.
    const hits = new Map<Perk, number>();
    for (const w of queryWords(said)) for (const p of find(w)) hits.set(p, (hits.get(p) ?? 0) + 1);
    // Counted among open perks: a closed one with every word must not hide the open ones.
    const most = Math.max(1, ...[...hits].flatMap(([p, n]) => (p.closed ? [] : [n])));
    found = perks.filter((p) => (hits.get(p) ?? 0) >= most || found.includes(p));
  }
  // Filler ("i need") must not push a perk up just because its name has the word.
  const words = queryWords(said).flatMap(tokens);
  const mine = (p: Perk) => !!college && p.colleges !== "all" && p.colleges.includes(college);
  const rank = (p: Perk) => score(p, words) + (mine(p) ? 20 : 0) + (FIRST.includes(p.id) ? 1 : 0) + (p.top ? 1 : 0);
  // Stable: equal ranks keep the list's own order.
  return found.map((p) => [p, rank(p)] as const).sort((a, b) => b[1] - a[1]).map(([p]) => p);
}

// Words that point at a need, for a search that found nothing.
const HINTS: Record<(typeof NEEDS)[number]["id"], string[]> = {
  food: ["food", "comida", "eat", "meal", "lunch", "pantry", "hungry"],
  money: ["money", "dinero", "rent", "cash", "grant", "bill", "scholarship"],
  laptop: ["laptop", "computer", "computadora", "tablet", "phone", "wifi"],
  job: ["job", "work", "trabajo", "internship", "resume", "career"],
  talk: ["therapy", "talk", "counseling", "health", "doctor"],
  fun: ["museum", "movie", "theater", "concert", "weekend", "free"],
};

export function closestNeeds(text: string) {
  const words = tokens(clean(text));
  const near = (id: keyof typeof HINTS) => Math.min(9, ...words.flatMap((w) => HINTS[id].map((h) => distance(w, h) / h.length)));
  // Food, money and a laptop lead when nothing is close: the sort keeps this order for ties.
  return NEEDS.map((n) => [n, near(n.id)] as const)
    .sort((a, b) => (a[1] > 0.4 ? 1 : a[1]) - (b[1] > 0.4 ? 1 : b[1]))
    .slice(0, 3)
    .map(([n]) => n);
}

// Searching in Spanish reads the Spanish text as well as the English. Cards show none of the fields changed here.
export const withTranslation = (perks: Perk[], t: T): Perk[] =>
  perks.map((p) => ({ ...p, blurb: `${p.blurb} ${t(p.blurb)}`, summary: `${p.summary} ${t(p.summary)}`, keywords: `${p.keywords ?? ""}, ${t(p.name)}, ${t(p.category)}` }));
