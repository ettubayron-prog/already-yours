import type { MetadataRoute } from "next";
import { COLLEGES } from "../data/colleges";
import { PERKS } from "../data/perks";
import { SITE_URL } from "../lib/config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...PERKS.map((p) => `/perks/${p.id}`), ...COLLEGES.map((c) => `/college/${c.id}`)];
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
