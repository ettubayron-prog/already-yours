import { ImageResponse } from "next/og";
import type { CollegeId } from "@/data/colleges";
import { COLLEGES } from "@/data/colleges";
import { PERKS } from "@/data/perks";
import type { Lang } from "./i18n";
import { headlinePerks } from "./needs";
import { available, yearlyTotal } from "./personal";
import { serverT } from "./server-t";

export const size = { width: 1200, height: 630 };

const notch = { position: "absolute" as const, left: 858, width: 60, height: 60, borderRadius: 30, background: "#ffffff", display: "flex" };

// Shared layout for the Open Graph and Twitter images: one big ticket on white.
export const ogImage = (big: string, small: string) =>
  new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#ffffff", padding: 60, color: "#1d1d1f" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: 828, height: 510, padding: 60, background: "#f5f5f7", borderRadius: "28px 0 0 28px" }}>
          <div style={{ display: "flex", fontSize: big.length > 16 ? 76 : 120, fontWeight: 700, lineHeight: 1.1 }}>{big}</div>
          <div style={{ display: "flex", fontSize: 46, marginTop: 24 }}>{small}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 252, height: 510, background: "#f5a800", borderLeft: "8px dashed #1d1d1f", borderRadius: "0 28px 28px 0" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", fontSize: 54, fontWeight: 700 }}>
            <span>Already</span>
            <span>Yours</span>
          </div>
        </div>
        <div style={{ ...notch, top: 30 }} />
        <div style={{ ...notch, top: 540 }} />
      </div>
    ),
    size,
  );

export function homeImage(lang: Lang) {
  const t = serverT(lang);
  const top = headlinePerks(PERKS);
  return ogImage(`${t("${n} a year.", { n: yearlyTotal(top) })} ${t("$0 with your CUNY ID.")}`, top.map((p) => t(p.name)).join(", "));
}

export function collegeImage(id: CollegeId, lang: Lang) {
  const t = serverT(lang);
  const { name } = COLLEGES.find((c) => c.id === id)!;
  return ogImage(t("{n} perks", { n: available(PERKS, id).length }), t("for {name} students", { name }));
}

export function perkImage(id: string, lang: Lang) {
  const t = serverT(lang);
  const perk = PERKS.find((p) => p.id === id);
  return ogImage(perk ? t(perk.value) : "Already Yours", perk ? t(perk.name) : "");
}
