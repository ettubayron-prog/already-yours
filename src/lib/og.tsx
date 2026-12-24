import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };

const notch = { position: "absolute" as const, left: 858, width: 60, height: 60, borderRadius: 30, background: "#14213d", display: "flex" };

// Shared layout for the Open Graph and Twitter images: one big ticket on navy.
export const ogImage = (big: string, small: string) =>
  new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#14213d", padding: 60, color: "#14213d" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: 828, height: 510, padding: 60, background: "white", borderRadius: "28px 0 0 28px" }}>
          <div style={{ display: "flex", fontSize: big.length > 16 ? 76 : 120, fontWeight: 700, lineHeight: 1.1 }}>{big}</div>
          <div style={{ display: "flex", fontSize: 46, marginTop: 24 }}>{small}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 252, height: 510, background: "#f5a800", borderLeft: "8px dashed #14213d", borderRadius: "0 28px 28px 0" }}>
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
