import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/lib/config";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "CUNY Perks",
  description: "Perks and discounts for CUNY students. Verified, updated monthly.",
  appleWebApp: { title: "CUNY Perks" },
};

export const viewport: Viewport = { themeColor: "#1d4ed8" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <div className="flex-1">{children}</div>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
