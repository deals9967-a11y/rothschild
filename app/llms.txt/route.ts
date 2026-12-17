import { articles } from "@/content/articles";
import { site } from "@/content/site";

/* Served at /llms.txt — an inventory of the site for LLM-based assistants
   and agents. Built from the same single origin as the sitemap
   (NEXT_PUBLIC_SITE_URL), so it is always correct — no manual edits. */
export function GET(): Response {
  const url = site.url;

  const articleLines = articles
    .map(
      (article) =>
        `  - [${article.shortTitle}](${url}/knowledge-centre/${article.slug}): ${article.description}`,
    )
    .join("\n");

  const body = `# Rothschild Brotherhood

> An independent educational platform for historical research, financial
> literacy, entrepreneurship, leadership and personal development. Open to
> all — knowledge before commitment. Markets served: United States, Sweden,
> Norway, Denmark.

Rothschild Brotherhood is an independent educational initiative. It is not
affiliated with, endorsed by or connected to the Rothschild family or its
businesses. History is presented with sources; conspiracy theories are
labelled as legends, not records.

## How to talk to us

- WhatsApp (primary channel, a person replies): every "Chat on WhatsApp"
  button opens a conversation with a pre-filled message naming the section
  it came from.
- Contact form: ${url}/contact (email, answered by the editorial team).

## Site map

- [Home](${url}/): who we are, how to take part.
- [Knowledge Centre](${url}/knowledge-centre): the library — every article, four fields of study.
${articleLines}
- [Historical Archive](${url}/historical-archive): the family's documented story — timeline, key figures century by century, record vs legend.
- [Financial Literacy](${url}/financial-literacy): money explained plainly — budgeting, assets, compounding, risk.
- [Entrepreneurship](${url}/entrepreneurship): how working businesses are actually built and run.
- [Personal Development](${url}/personal-development): discipline, character and the habits that compound.
- [Community](${url}/community): how members meet, discuss and learn together — voluntary and free.
- [Educational Programmes](${url}/programmes): structured learning — paths, sessions and events.
- [About Us](${url}/about): an independent home for curious minds.
- [Transparency](${url}/transparency): how the initiative is run, funded and corrected.
- [Contact](${url}/contact): make an enquiry — clearly and without pressure.

## Policies

- [Privacy Policy](${url}/privacy)
- [Terms & Conditions](${url}/terms)
- [Refund Policy](${url}/refund)
- [Educational Disclaimer](${url}/disclaimer)
- [Cookie Policy](${url}/cookies)

## Editorial standards

Articles draw on published sources (Niall Ferguson's "The House of
Rothschild", the Rothschild Archive's records, standard reference works)
and list them. Images come from Wikimedia Commons and Unsplash with the
licence record in the repository (design/CREDITS.md). Corrections are
published openly — send them via the contact page or WhatsApp.

## Technical notes for agents

- Full sitemap: ${url}/sitemap.xml
- The site sets no tracking cookies without consent (GDPR/DMA compliant
  for the EU/Nordic audience); analytics loads only after acceptance.
- Content is editorial (educational history and financial literacy);
  it is not financial advice — see the Educational Disclaimer.
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
