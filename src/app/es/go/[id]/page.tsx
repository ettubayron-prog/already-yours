import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GoPage from "@/components/pages/GoPage";
import { PERKS } from "@/data/perks";

export const dynamicParams = false;
export const metadata: Metadata = { robots: { index: false } };

export function generateStaticParams() {
  return PERKS.map((p) => ({ id: p.id }));
}

export default async function Go({ params }: PageProps<"/es/go/[id]">) {
  const { id } = await params;
  const perk = PERKS.find((p) => p.id === id);
  if (!perk) notFound();
  return <GoPage to={perk.sourceUrl} lang="es" />;
}
