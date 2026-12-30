import type { MetadataRoute } from "next";
import { COLLEGES } from "../data/colleges";
import { PERKS } from "../data/perks";
import { SITE_URL } from "../lib/config";
import { current, nyDay } from "../lib/dates";
import { localePath } from "../lib/i18n";

export const dynamic = "force-static";

// Every page in both languages. An offer that has ended is left out.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...current(PERKS, nyDay(new Date())).map((p) => `/perks/${p.id}`), ...COLLEGES.map((c) => `/college/${c.id}`)];
  const url = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;
  return paths.flatMap((path) => {
    const languages = { en: url(path), es: url(localePath("es", path)) };
    return [languages.en, languages.es].map((u) => ({ url: u, alternates: { languages } }));
  });
}
