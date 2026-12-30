"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { english, makeT, type Dict, type Lang, type T } from "@/lib/i18n";

const Context = createContext<{ lang: Lang; t: T }>({ lang: "en", t: english });

export const useT = () => useContext(Context);

export function LangProvider({ lang, dict, children }: { lang: Lang; dict: Dict; children: ReactNode }) {
  const value = useMemo(() => ({ lang, t: makeT(dict) }), [lang, dict]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
