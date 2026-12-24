import { PERKS } from "@/data/perks";
import { ogImage } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "A perk for CUNY students";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return PERKS.map((p) => ({ id: p.id }));
}

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const perk = PERKS.find((p) => p.id === id);
  return ogImage(perk?.value ?? "Already Yours", perk?.name ?? "");
}
