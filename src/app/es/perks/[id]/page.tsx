import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PerkPage from "@/components/pages/PerkPage";
import { PERKS } from "@/data/perks";
import { perkMetadata } from "@/lib/meta";

// Pattern from node_modules/next/dist/docs/app/api-reference/file-conventions/dynamic-routes.md (params is a Promise)
// and .../route-segment-config/dynamicParams.md (false => 404 for ids not in generateStaticParams).
export const dynamicParams = false;

export function generateStaticParams() {
  return PERKS.map((p) => ({ id: p.id }));
}

const find = (id: string) => PERKS.find((p) => p.id === id);

export async function generateMetadata({ params }: PageProps<"/es/perks/[id]">): Promise<Metadata> {
  const perk = find((await params).id);
  return perk ? perkMetadata(perk, "es") : {};
}

export default async function Page({ params }: PageProps<"/es/perks/[id]">) {
  const perk = find((await params).id);
  if (!perk) notFound();
  return <PerkPage perk={perk} lang="es" />;
}
