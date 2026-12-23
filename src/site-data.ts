// Machine-readable versions of the page, built from the same copy as the page (src/content.ts),
// so search engines and AI assistants always read what visitors see.
// Used at build time by scripts/prerender.mjs: JSON-LD goes into index.html, the rest into dist/.
import {
  BOOKING_URL,
  COMMUNITY_URL,
  about,
  building,
  business,
  hero,
  learn,
  socials,
  tagline,
} from "./content";
import { images } from "./images";

export const SITE_URL = "https://www.ibrahimramzan.com";
const PERSON_ID = `${SITE_URL}/#person`;
const SITE_ID = `${SITE_URL}/#website`;
const PAGE_ID = `${SITE_URL}/#profile`;

export const SITE_TITLE = `Ibrahim Ramzan | ${tagline}`;
export const SITE_DESCRIPTION = "I build AI products, help business owners use AI where it pays off, and share how it is really built.";

/** Plain text: no non-breaking hyphens or curly quotes, which some tools read badly. */
const plain = (s: string) => s.replace(/\u2011/g, "-").replace(/[\u2018\u2019]/g, "'");
const abs = (p: string) => (p.startsWith("http") ? p : `${SITE_URL}${p}`);

/** schema.org data for search engines and AI assistants (JSON-LD). */
export function jsonLd(buildDate: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": SITE_ID,
        url: `${SITE_URL}/`,
        name: "Ibrahim Ramzan",
        alternateName: SITE_TITLE,
        description: SITE_DESCRIPTION,
        inLanguage: "en",
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "ProfilePage",
        "@id": PAGE_ID,
        url: `${SITE_URL}/`,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        inLanguage: "en",
        isPartOf: { "@id": SITE_ID },
        about: { "@id": PERSON_ID },
        mainEntity: { "@id": PERSON_ID },
        primaryImageOfPage: { "@type": "ImageObject", url: `${SITE_URL}/og.jpg`, width: 1200, height: 630 },
        dateModified: buildDate,
      },
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: "Ibrahim Ramzan",
        givenName: "Ibrahim",
        familyName: "Ramzan",
        url: `${SITE_URL}/`,
        image: { "@type": "ImageObject", url: abs(images.hero.src), width: images.hero.width, height: images.hero.height, caption: images.hero.alt },
        jobTitle: tagline,
        description: plain(hero.text),
        knowsAbout: ["Artificial intelligence", "AI products", "AI automation", "AI agents", "Software development", "AI consulting"],
        sameAs: socials.map((s) => s.url),
        makesOffer: business.services.map((s) => ({
          "@type": "Offer",
          url: BOOKING_URL,
          itemOffered: { "@type": "Service", name: s.name, description: plain(s.text), provider: { "@id": PERSON_ID } },
        })),
      },
      ...building.items.map((w) => ({
        "@type": "CreativeWork",
        "@id": `${SITE_URL}/#${w.name.toLowerCase()}`,
        name: w.name,
        url: w.url,
        description: plain(w.text),
        image: abs(images[w.image].src),
        creator: { "@id": PERSON_ID },
      })),
    ],
  };
}

/** /llms.txt: a short Markdown summary for AI assistants (format from llmstxt.org). */
export function llmsTxt() {
  const lines = [
    "# Ibrahim Ramzan",
    "",
    `> ${tagline}. ${SITE_DESCRIPTION}`,
    "",
    "This is the personal website of Ibrahim Ramzan. The text below is in his own words.",
    "",
    `Website: ${SITE_URL}/`,
    "",
    "## About",
    "",
    ...about.paragraphs.map((p) => `${plain(p)}`).flatMap((p) => [p, ""]),
    "## What I'm building",
    "",
    plain(building.intro),
    "",
    ...building.items.map((w) => `- [${w.name}](${w.url}): ${plain(w.text)}`),
    `- ${building.behind.title}: ${plain(building.behind.text)}`,
    "",
    "## For business owners",
    "",
    plain(business.title),
    "",
    "Common problems I help with:",
    "",
    ...business.problems.map((p) => `- ${plain(p)}`),
    "",
    "Services:",
    "",
    ...business.services.map((s) => `- ${s.name}: ${plain(s.text)}`),
    "",
    "How it works:",
    "",
    ...business.steps.map((s, i) => `${i + 1}. ${plain(s)}`),
    "",
    `- [Book a free call](${BOOKING_URL}): free 15 or 30 minute call.`,
    "",
    "## Learn with me",
    "",
    plain(learn.text),
    "",
    ...learn.items.map((i) => `- ${i.name}: ${plain(i.text)}`),
    "",
    COMMUNITY_URL ? `- [Join the free community](${COMMUNITY_URL}): ${plain(learn.note)}` : "- Free community: opening soon.",
    "",
    "## Links",
    "",
    `- [Book a free call](${BOOKING_URL})`,
    ...socials.map((s) => `- [${s.label}](${s.url})`),
    "",
  ];
  return lines.join("\n");
}

/** sitemap.xml with the build date and the main images. */
export function sitemapXml(buildDate: string) {
  const imgs = [images.hero, ...building.items.map((w) => images[w.image]), images.office];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${SITE_URL}/</loc>
    <lastmod>${buildDate}</lastmod>
${imgs.map((i) => `    <image:image><image:loc>${abs(i.src)}</image:loc></image:image>`).join("\n")}
  </url>
</urlset>
`;
}
