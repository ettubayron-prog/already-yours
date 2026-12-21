import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };

// Shared layout for the Open Graph and Twitter images.
export const ogImage = (big: string, small: string) =>
  new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#1d4ed8", color: "white" }}>
        <div style={{ display: "flex", fontSize: big.length > 20 ? 80 : 150, fontWeight: 700, lineHeight: 1.1 }}>{big}</div>
        <div style={{ display: "flex", fontSize: 56, marginTop: 24 }}>{small}</div>
        <div style={{ display: "flex", fontSize: 32, marginTop: 48, opacity: 0.85 }}>CUNY Perks · cuny-perks.vercel.app</div>
      </div>
    ),
    size,
  );
