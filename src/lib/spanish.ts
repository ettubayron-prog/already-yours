import { NEEDS } from "./needs";
import type { Perk } from "./types";

const need = (id: (typeof NEEDS)[number]["id"]) => NEEDS.find((n) => n.id === id)!.match;

// Written without accents. Leave out words that also mean something in English ("pan", "once", "red", "doctor").
const WORDS: [(p: Perk) => boolean, string[]][] = [
  [(p) => p.cost === "free", ["gratis"]],
  [need("food"), ["comida", "comer", "hambre", "despensa", "alimentos"]],
  [need("money"), ["dinero", "plata", "beca", "efectivo"]],
  [need("job"), ["trabajo", "trabajar", "empleo", "pasantia"]],
  [need("laptop"), ["computadora", "computador", "portatil", "ordenador"]],
  [need("talk"), ["salud", "terapia", "psicologo", "consejeria"]],
  [(p) => p.category === "Transit", ["transporte", "tren", "autobus", "pasaje", "guagua"]],
];

export const SPANISH = new Map(WORDS.flatMap(([match, words]) => words.map((w) => [w, match] as const)));

export const noAccents = (w: string) => w.normalize("NFD").replace(/\p{Diacritic}/gu, "");
