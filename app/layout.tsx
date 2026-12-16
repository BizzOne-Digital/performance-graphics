import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import { Toaster } from "sonner";
import { SITE_URL } from "@/lib/config";
import { getSettings } from "@/lib/data/public";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const viewport: Viewport = { themeColor: "#10151c", width: "device-width", initialScale: 1 };

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `${s.businessName}`, template: `%s | ${s.seoSuffix}` },
    description: s.seoDescription,
    applicationName: s.brandName,
    icons: { icon: s.favicon, apple: s.favicon === "/favicon.svg" ? "/images/apple-touch-icon.png" : s.favicon },
    formatDetection: { telephone: false },
  };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-CA" data-scroll-behavior="smooth" className={`${inter.variable} ${manrope.variable}`}>
      <body>
        {children}
        <Toaster position="bottom-right" toastOptions={{ style: { fontFamily: "var(--font-inter)", fontSize: "0.95rem" } }} closeButton />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
