import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteHeader } from "./components/SiteHeader";
import { SiteFooter } from "./components/SiteFooter";
import { WhatsAppFloat } from "./components/WhatsAppFloat";
import { MobileActionBar } from "./components/MobileActionBar";
import { CookieBanner } from "./components/CookieBanner";
import { GA4 } from "./components/GA4";
import { JsonLd } from "./components/JsonLd";
import { absoluteUrl, OG_IMAGE } from "./lib/seo";
import { site } from "@/content/site";

/* Self-hosted variable fonts (app/fonts, subset to latin). The files live
   in the repository — no requests to Google at build or run time, so the
   build is deterministic and the fonts preload with zero layout shift. */
const playfair = localFont({
  src: [
    { path: "./fonts/playfair-variable.woff2", style: "normal" },
    { path: "./fonts/playfair-italic-variable.woff2", style: "italic" },
  ],
  variable: "--font-playfair",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter-variable.woff2",
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Independent Educational Platform`,
    template: `%s ${site.titleSuffix}`,
  },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    url: site.url,
    title: `${site.name} — Independent Educational Platform`,
    description: site.description,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${site.name} — independent educational platform`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [OG_IMAGE],
  },
};

/* Applies the visitor's stored theme before the first paint — no flash.
   Mirrors app/lib/theme.ts (storage key + values). */
const THEME_BOOT = `try{var t=localStorage.getItem("rb-theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme={site.defaultTheme}
      suppressHydrationWarning
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="has-mobile-bar">
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT }} />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <WhatsAppFloat />
        <MobileActionBar />
        <CookieBanner />
        <GA4 />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            name: site.name,
            url: site.url,
            description: site.description,
            slogan: site.tagline,
            logo: absoluteUrl("/images/brand-mark.png"),
            disambiguatingDescription: site.independence,
          }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: site.name,
            url: site.url,
            description: site.description,
          }}
        />
      </body>
    </html>
  );
}
