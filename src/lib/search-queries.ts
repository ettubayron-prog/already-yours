import type { CollegeId } from "../data/colleges";
import { PERKS } from "../data/perks";

// What students type, and the perk that should be in the first three results.
// Where several perks answer equally well ("hungry" with no college picked), any one of them counts.
// shortcut: hand-written, not logged from real students; add the searches that find nothing once they are known.
export type Query = [text: string, want: string[], college?: CollegeId];

const ids = (match: (id: string) => boolean) => PERKS.map((p) => p.id).filter(match);

// Food any CUNY student can get.
const FOOD = ["cuny-resource-centers", "cuny-snap-help", "ccny-bennys-food-pantry", "city-tech-nest-food-pantry", "york-hungry-for-knowledge-pantry", "brooklyn-college-food-pantry", "guttman-grizzly-pantry"];
const SNAP = ["cuny-snap-help"];
const MONEY = ["cuny-resource-centers", "cuny-snap-help", "cuny-asap", "cuny-ace", "nyc-free-tax-prep"];
const GRANTS = ids((id) => /emergency|basic-needs-grant/.test(id));
const LAPTOPS = ids((id) => /laptop|device-loan|technology-loan|device/.test(id));
const THERAPY = ids((id) => /counseling|teletherapy|crisis/.test(id));
const MUSEUMS = [...ids((id) => PERKS.find((p) => p.id === id)!.category === "Museums & culture"), "culture-pass"];
const FARES = ["fair-fares-half-price-transit"];
const LEGAL = ["cuny-citizenship-now"];
const CARE = ["cuny-child-care"];
const INTERVIEW = ["hostos-suited-for-success", "lehman-career-closet"];
const NYT = ["nyt-digital-pass"];
const WSJ = ["wsj-academic-pass"];
const JOBS = ["york-handshake-career-platform"];

export const QUERIES: Query[] = [
  ["hungry", FOOD],
  ["food", FOOD],
  ["free food", FOOD],
  ["groceries", FOOD],
  ["pantry", FOOD],
  ["food pantry", FOOD],
  ["i need food today", FOOD],
  ["foood", FOOD],
  ["hungy", FOOD],
  ["grocerys", FOOD],
  ["pantri", FOOD],
  ["comida", FOOD],
  ["comida gratis", FOOD],
  ["tengo hambre", FOOD],
  ["food stamps", SNAP],
  ["ebt", SNAP],
  ["snap", SNAP],
  ["cupones de comida", SNAP],
  ["estampillas de comida", SNAP],
  ["lunch", ["bmcc-lunch-discounts"], "bmcc"],
  ["food", ["bmcc-panther-pantry"], "bmcc"],
  ["food", ["laguardia-food-pantry"], "laguardia"],

  ["im broke", MONEY],
  ["i'm broke", MONEY],
  ["i need money", MONEY],
  ["money", MONEY],
  ["no money", MONEY],
  ["dinero", MONEY],
  ["necesito dinero", MONEY],
  ["rent", GRANTS],
  ["can't pay rent", GRANTS],
  ["renta", GRANTS],
  ["alquiler", GRANTS],
  ["emergency money", GRANTS],
  ["rent", ["laguardia-basic-needs-grant"], "laguardia"],
  ["emergency grant", ["city-tech-emergency-grant"], "city-tech"],
  ["beca", [...GRANTS, "cuny-asap", "cuny-ace"]],
  ["tuition", ["cuny-asap", "cuny-ace", "cuny-reconnect"]],
  ["matricula", ["cuny-asap", "cuny-ace", "cuny-reconnect"]],
  ["asap", ["cuny-asap"]],
  ["ace", ["cuny-ace"]],
  ["taxes", ["nyc-free-tax-prep"]],
  ["tax refund", ["nyc-free-tax-prep"]],
  ["impuestos", ["nyc-free-tax-prep"]],
  ["transfer", ["cuny-transfer-fee-waiver"]],
  ["textbooks", ["cuny-zero-textbook-cost", "cuny-asap", "cuny-ace"]],
  ["free books", ["cuny-zero-textbook-cost", "cuny-library-databases"]],
  ["libros gratis", ["cuny-zero-textbook-cost", "cuny-library-databases"]],

  ["metro", FARES],
  ["omny", FARES],
  ["metrocard", FARES],
  ["metro card", FARES],
  ["metrocrad", FARES],
  ["subway", FARES],
  ["train", FARES],
  ["bus", FARES],
  ["tren", FARES],
  ["transporte", FARES],
  ["nj transit", ["baruch-nj-transit-discount"]],

  ["compu", LAPTOPS],
  ["computadora", LAPTOPS],
  ["laptop", LAPTOPS],
  ["lap top", LAPTOPS],
  ["laptp", LAPTOPS],
  ["computer", LAPTOPS],
  ["ipad", LAPTOPS],
  ["compu", ["bmcc-student-laptop-loaner"], "bmcc"],
  ["laptop", ["laguardia-laptop-loan"], "laguardia"],

  ["free ny times", NYT],
  ["nyt", NYT],
  ["new york times", NYT],
  ["wsj", WSJ],
  ["wall street journal", WSJ],
  ["newspaper", [...NYT, ...WSJ]],
  ["periodico", [...NYT, ...WSJ]],
  ["bloomberg", ["ccny-bloomberg-lab", "lehman-bloomberg-lab"]],

  ["microsoft word", ["microsoft-365"]],
  ["excel", ["microsoft-365"]],
  ["adobe", ["adobe-express"]],
  ["linkedin", ["linkedin-learning"]],
  ["github", ["github-student-developer-pack"]],
  ["coding", ["github-student-developer-pack"]],

  ["therapy", THERAPY],
  ["terapia", THERAPY],
  ["therapist", THERAPY],
  ["terapy", THERAPY],
  ["depressed", THERAPY],
  ["anxiety", THERAPY],
  ["ansiedad", THERAPY],
  ["psicologo", THERAPY],
  ["stressed", THERAPY],
  ["suicidal", ["cuny-crisis-text-line"]],
  ["doctor", ["csi-health-center"], "csi"],

  ["abogado", LEGAL],
  ["lawyer", LEGAL],
  ["daca", LEGAL],
  ["green card", LEGAL],
  ["immigration", LEGAL],
  ["inmigracion", LEGAL],
  ["ciudadania", LEGAL],

  ["daycare", CARE],
  ["day care", CARE],
  ["childcare", CARE],
  ["child care", CARE],
  ["guarderia", CARE],
  ["cuidado de niños", CARE],

  ["winter coat", ["laguardia-clothing-boutique"]],
  ["free clothes", ["laguardia-clothing-boutique", ...INTERVIEW]],
  ["ropa", ["laguardia-clothing-boutique", ...INTERVIEW]],
  ["suit", INTERVIEW],
  ["interview clothes", INTERVIEW],

  ["job", JOBS],
  ["internship", JOBS],
  ["trabajo", JOBS],

  ["id", ["idnyc"]],
  ["idnyc", ["idnyc"]],
  ["museum", MUSEUMS],
  ["museo", MUSEUMS],
  ["free museums", MUSEUMS],
  ["things to do", MUSEUMS],
  ["date ideas", MUSEUMS],
  ["met", ["met-museum-pay-what-you-wish"]],
  ["whitney", ["whitney-free-cuny", "whitney-free-25-and-under"]],
  ["broadway", ["tdf-reduced-membership-cuny"]],
  ["concert", ["kaufman-music-center-cuny-tickets"]],
  ["culture pass", ["culture-pass"]],
  ["tutoring", ["bmcc-supplemental-instruction"], "bmcc"],
  ["tutoria", ["bmcc-supplemental-instruction"], "bmcc"],

  // Found nothing or the wrong thing when first tried, after the list above was already passing.
  ["starving", FOOD],
  ["where can i eat", FOOD],
  ["comida para hoy", FOOD],
  ["cheap train tickets", [...FARES, "baruch-nj-transit-discount"]],
  ["mta discount", FARES],
  ["necesito una computadora", LAPTOPS],
  ["talk to someone", THERAPY],
  ["help with taxes", ["nyc-free-tax-prep"]],
  ["pay my bills", [...GRANTS, "cuny-resource-centers"]],
  ["kids care while i study", CARE],
  ["paid internship", JOBS],
];
