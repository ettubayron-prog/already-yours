"use client";

import type { ReactNode } from "react";
import { ES } from "@/data/es";
import { LangProvider } from "./Lang";

// The dictionary is imported here only, so English pages never download it.
export default function EsProvider({ children }: { children: ReactNode }) {
  return (
    <LangProvider lang="es" dict={ES}>
      <div lang="es">{children}</div>
    </LangProvider>
  );
}
