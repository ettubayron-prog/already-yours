import { PERKS } from "@/data/perks";
import { perkImage } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "Un beneficio para estudiantes de CUNY";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return PERKS.map((p) => ({ id: p.id }));
}

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  return perkImage((await params).id, "es");
}
