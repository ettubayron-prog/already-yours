import type { Metadata } from "next";
import EsProvider from "@/components/EsProvider";

export const metadata: Metadata = { description: "Cosas gratis y descuentos para estudiantes de CUNY." };

export default function SpanishLayout({ children }: LayoutProps<"/es">) {
  return <EsProvider>{children}</EsProvider>;
}
