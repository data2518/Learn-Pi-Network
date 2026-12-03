import type React from "react";
import type { Metadata, Viewport } from "next";
import {
  Kanit,
  Prompt,
  Noto_Sans,
  Noto_Sans_SC,
  Noto_Sans_Devanagari,
  Noto_Sans_Arabic,
} from "next/font/google";
import { APP_CONFIG } from "@/lib/app-config";
import { LanguageProvider } from "@/components/i18n/language-provider";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const kanit = Kanit({ weight: ["400", "500", "600", "700"], subsets: ["thai", "latin", "latin-ext", "vietnamese"] });
const prompt = Prompt({ weight: ["400", "500", "600", "700"], subsets: ["thai", "latin", "latin-ext", "vietnamese"] });

// Per-script fonts; globals.css switches to them based on <html lang>.
const notoCyrillic = Noto_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["cyrillic", "cyrillic-ext", "arabic"],
  variable: "--font-noto-cyrillic",
  display: "swap",
});
const notoChinese = Noto_Sans_SC({
  weight: ["400", "500", "700"],
  variable: "--font-noto-sc",
  display: "swap",
  preload: false,
});
const notoDevanagari = Noto_Sans_Devanagari({
  weight: ["400", "500", "600", "700"],
  subsets: ["devanagari", "latin"],
  variable: "--font-noto-devanagari",
  display: "swap",
});
const notoArabic = Noto_Sans_Arabic({
  weight: ["400", "500", "600", "700"],
  subsets: ["arabic", "latin"],
  variable: "--font-noto-arabic",
  display: "swap",
});

const appName = APP_CONFIG.NAME;
const appDescription = APP_CONFIG.DESCRIPTION;

export const metadata: Metadata = {
  title: appName,
  description: appDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    title: appName,
    description: appDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: appName,
    description: appDescription,
  },
    generator: 'v0.app'
};

// resizes-content makes the layout shrink with the mobile keyboard so the chat input stays visible.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  interactiveWidget: "resizes-content",
  themeColor: "#4a0e8f",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" suppressHydrationWarning>
      <body
        className={`${prompt.className} ${notoCyrillic.variable} ${notoChinese.variable} ${notoDevanagari.variable} ${notoArabic.variable}`}
        style={{ "--font-heading": kanit.style.fontFamily } as React.CSSProperties}
      >
        <LanguageProvider>
          {children}
          <Toaster position="top-center" />
        </LanguageProvider>
      </body>
    </html>
  );
}
