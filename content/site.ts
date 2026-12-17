/* ==========================================================================
   SITE CONFIGURATION — typed content file (Phase 1 CMS)
   content/site.ts

   Single source of truth for navigation, footer links, the WhatsApp
   conversion channel, the theme default and the independence statement.
   Edit values here — no component changes needed.
   ========================================================================== */

export const site = {
  name: "Rothschild Brotherhood",
  /** Title suffix used on inner pages. */
  titleSuffix: "— Rothschild Brotherhood",
  tagline: "Knowledge builds understanding. Discipline builds legacy.",
  description:
    "An independent educational community for historical research, financial literacy, entrepreneurship, leadership and personal development. Open to all — knowledge before commitment.",
  /** Production origin. Set NEXT_PUBLIC_SITE_URL in the hosting environment
   * (see .env.example) — canonical URLs, the sitemap, robots.txt, Open
   * Graph and structured data all build from this single value. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://rothschild-brotherhood.example",
  /**
   * Owner's WhatsApp (client-provided, 17 Dec 2026) — +1 919 579 7060.
   * One value updates every WhatsApp link on the site.
   */
  whatsappNumber: "19195797060",
  /**
   * Theme shown to first-time visitors. "dark" is the approved editorial
   * design (navy sections on ivory); "light" is the white theme. Visitors
   * can switch at any time — the choice is remembered per browser.
   */
  defaultTheme: "dark" as "dark" | "light",
  whatsappDefaultMessage:
    "Hello, I'd like to know more about Rothschild Brotherhood.",
  independence:
    "An independent educational initiative — not affiliated with, endorsed by or connected to the Rothschild family or its businesses.",
} as const;

export type Theme = "dark" | "light";

/** Build a WhatsApp deep link with a pre-filled message. */
export function waLink(message: string = site.whatsappDefaultMessage): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Shared WhatsApp messages per context — exact copy from the approved mockups. */
export const waMessages = {
  home: site.whatsappDefaultMessage,
  about: site.whatsappDefaultMessage,
  archive: "Hello, I have a question about the Historical Archive.",
  knowledge: "Hello, I'd like to know more about the Knowledge Centre.",
  knowledgeNewsletter:
    "Hello, I'd like to know when new Knowledge Centre articles are published.",
  financial:
    "Hello, I'd like to know more about the Financial Literacy resources.",
  entrepreneurship:
    "Hello, I'd like to know more about the Entrepreneurship resources.",
  personal:
    "Hello, I'd like to know more about the Personal Development resources.",
  community: "Hello, I'd like to know more about joining the community.",
  programmes:
    "Hello, I'd like to know more about the educational programmes.",
  contact: "Hello, I have a question for the Rothschild Brotherhood team.",
  thankYou: "Hello, I just sent an enquiry through the website.",
  transparency:
    "Hello, I have a transparency question about Rothschild Brotherhood.",
  articleExample:
    "Hello, I just read 'From the Judengasse to Five Capitals' and I have a question.",
} as const;

/** Pre-filled WhatsApp message shown by the floating button / mobile bar per
 *  route (mockups: the shell adapts its message to the page context). */
export function waMessageForPath(pathname: string): string {
  const clean = pathname.split("?")[0];
  if (clean.startsWith("/knowledge-centre/from-the-judengasse")) {
    return waMessages.articleExample;
  }
  return (
    waMessagesByRoute[clean] ?? site.whatsappDefaultMessage
  );
}

const waMessagesByRoute: Record<string, string> = {
  "/": waMessages.home,
  "/about": waMessages.about,
  "/knowledge-centre": waMessages.knowledge,
  "/historical-archive": waMessages.archive,
  "/financial-literacy": waMessages.financial,
  "/entrepreneurship": waMessages.entrepreneurship,
  "/personal-development": waMessages.personal,
  "/community": waMessages.community,
  "/programmes": waMessages.programmes,
  "/contact": waMessages.contact,
  "/thank-you": waMessages.thankYou,
  "/transparency": waMessages.transparency,
};

export type NavLink = { label: string; href: string };

/** Primary header navigation (desktop) — also the first mobile group. */
export const primaryNav: NavLink[] = [
  { label: "Knowledge Centre", href: "/knowledge-centre" },
  { label: "Historical Archive", href: "/historical-archive" },
  { label: "Financial Literacy", href: "/financial-literacy" },
  { label: "Entrepreneurship", href: "/entrepreneurship" },
  { label: "Personal Development", href: "/personal-development" },
];

/** Secondary mobile drawer links (below the primary group). */
export const secondaryNav: NavLink[] = [
  { label: "Community", href: "/community" },
  { label: "Educational Programmes", href: "/programmes" },
  { label: "Transparency", href: "/transparency" },
  { label: "Contact", href: "/contact" },
];

/** The drawer's first group repeats the primary nav plus About Us. */
export const mobileNavPrimary: NavLink[] = [
  ...primaryNav,
  { label: "About Us", href: "/about" },
];

export type FooterGroup = { title: string; links: NavLink[] };

export const footerGroups: FooterGroup[] = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "Knowledge Centre", href: "/knowledge-centre" },
      { label: "Historical Archive", href: "/historical-archive" },
      { label: "Community", href: "/community" },
      { label: "Educational Programmes", href: "/programmes" },
    ],
  },
  {
    title: "Learn",
    links: [
      { label: "Financial Literacy", href: "/financial-literacy" },
      { label: "Entrepreneurship", href: "/entrepreneurship" },
      { label: "Personal Development", href: "/personal-development" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Transparency", href: "/transparency" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];

export const legalLinks: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Refund Policy", href: "/refund" },
  { label: "Educational Disclaimer", href: "/disclaimer" },
  { label: "Cookie Policy", href: "/cookies" },
];

/** The site-wide reading chain used by the Continue band (design round 2). */
export const readingChain: { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  { label: "Knowledge Centre", href: "/knowledge-centre" },
  { label: "Historical Archive", href: "/historical-archive" },
  { label: "Financial Literacy", href: "/financial-literacy" },
  { label: "Entrepreneurship", href: "/entrepreneurship" },
  { label: "Personal Development", href: "/personal-development" },
  { label: "Community", href: "/community" },
  { label: "Educational Programmes", href: "/programmes" },
  { label: "Contact Us", href: "/contact" },
];
