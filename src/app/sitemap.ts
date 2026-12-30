import type { MetadataRoute } from "next";
import { COLLEGES } from "../data/colleges";
import { PERKS } from "../data/perks";
import { SITE_URL } from "../lib/config";
import { current, nyDay } from "../lib/dates";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // An offer that has ended is left out.
  const paths = ["", ...current(PERKS, nyDay(new Date())).map((p) => `/perks/${p.id}`), ...COLLEGES.map((c) => `/college/${c.id}`)];
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
