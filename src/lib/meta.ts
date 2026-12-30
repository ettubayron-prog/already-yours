// Page titles, descriptions and the links between the two languages.
import type { Metadata } from "next";
import type { CollegeId } from "@/data/colleges";
import { PERKS } from "@/data/perks";
import { collegeMeta } from "./college";
import { localePath, type Lang } from "./i18n";
import { available } from "./personal";
import { serverT } from "./server-t";
import type { Perk } from "./types";

const alternates = (lang: Lang, path: string): Metadata["alternates"] => ({
  canonical: localePath(lang, path),
  languages: { en: path, es: localePath("es", path), "x-default": path },
});

export function homeMetadata(lang: Lang): Metadata {
  const t = serverT(lang);
  return {
    title: t("CUNY student perks and discounts | Already Yours"),
    description: t("{n} perks and discounts for CUNY students: software, food, transit, museums and more. Find yours by college.", { n: available(PERKS, "").length }),
    alternates: alternates(lang, "/"),
  };
}

export function collegeMetadata(id: CollegeId, lang: Lang): Metadata {
  const { title, description } = collegeMeta(PERKS, id, serverT(lang));
  return { title, description, alternates: alternates(lang, `/college/${id}`) };
}

export function perkMetadata(perk: Perk, lang: Lang): Metadata {
  const t = serverT(lang);
  return { title: `${t(perk.name)} | Already Yours`, description: t(perk.summary), alternates: alternates(lang, `/perks/${perk.id}`) };
}
