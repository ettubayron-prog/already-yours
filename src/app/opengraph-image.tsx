import { PERKS } from "@/data/perks";
import { ogImage } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "Already Yours: free and discounted things CUNY students get";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return ogImage(`${PERKS.filter((p) => !p.closed).length} free and discounted things`, "CUNY students get");
}
