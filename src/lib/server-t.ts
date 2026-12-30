// For pages rendered at build time. Client components get their words from <LangProvider> instead.
import { ES } from "@/data/es";
import { makeT, type Lang, type T } from "./i18n";

const spanish = makeT(ES);
const english = makeT();

export const serverT = (lang: Lang): T => (lang === "es" ? spanish : english);
