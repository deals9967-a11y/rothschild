import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "./components/SiteHeader";
import { SiteFooter } from "./components/SiteFooter";
import { WhatsAppFloat } from "./components/WhatsAppFloat";
import { MobileActionBar } from "./components/MobileActionBar";
import { CookieBanner } from "./components/CookieBanner";
import { site } from "@/content/site";

/* Self-hosted via next/font — no requests to Google at runtime, no layout shift. */
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} — Independent Educational Platform`,
    template: `%s ${site.titleSuffix}`,
  },
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="has-mobile-bar">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <WhatsAppFloat />
        <MobileActionBar />
        <CookieBanner />
      </body>
    </html>
  );
}
