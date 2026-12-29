import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CollegePage from "@/components/pages/CollegePage";
import { COLLEGES } from "@/data/colleges";
import { collegeMetadata } from "@/lib/meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return COLLEGES.map((c) => ({ id: c.id }));
}

const find = (id: string) => COLLEGES.find((c) => c.id === id);

export async function generateMetadata({ params }: PageProps<"/es/college/[id]">): Promise<Metadata> {
  const college = find((await params).id);
  return college ? collegeMetadata(college.id, "es") : {};
}

export default async function Page({ params }: PageProps<"/es/college/[id]">) {
  const college = find((await params).id);
  if (!college) notFound();
  return <CollegePage id={college.id} lang="es" />;
}
