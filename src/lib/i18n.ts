// The English sentence is the key. A missing translation shows English, and a test fails.
export type Lang = "en" | "es";
export type Dict = Record<string, string>;
export type T = (text: string, vars?: Record<string, string | number>) => string;

export const makeT =
  (dict?: Dict): T =>
  (text, vars = {}) =>
    (dict?.[text] ?? text).replace(/\{(\w+)\}/g, (all, name) => String(vars[name] ?? all));

export const english: T = makeT();

// "/perks/x" -> "/es/perks/x" for Spanish, unchanged for English.
export const localePath = (lang: Lang, path: string): string => (lang === "es" ? (path === "/" ? "/es" : `/es${path}`) : path);

export const otherLangPath = (path: string): string => (/^\/es(\/|$)/.test(path) ? path.slice(3) || "/" : localePath("es", path));
