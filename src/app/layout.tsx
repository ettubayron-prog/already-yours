import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Archivo } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { SITE_URL } from "@/lib/config";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], display: "swap", variable: "--font-archivo" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Already Yours",
  description: "Free stuff and discounts for CUNY students. Verified, updated monthly.",
  appleWebApp: { title: "Already Yours" },
};

export const viewport: Viewport = { themeColor: "#14213d" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <head>
        {/* Runs before first paint, so a saved college never flashes the chooser. */}
        <script dangerouslySetInnerHTML={{ __html: `try{localStorage.getItem("college")&&(document.documentElement.dataset.college="saved")}catch{}` }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
