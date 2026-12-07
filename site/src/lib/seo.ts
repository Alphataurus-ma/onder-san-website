import { EMAIL, OFFICES, WHATSAPP_NUMBER } from "./contact";
import { SERVICES } from "./services";

// SEO values for the head. While the editor migration is not finalized, Wix's page SEO settings
// still belong to the old Editor pages, so the new pages carry their own tags (lib/../Layout).
export const SITE_URL = "https://www.ondersantercume.com";
export const SITE_NAME = "Önder San Tercüme";
/** 1200×630 share image in the site's Wix Media (source: design/share/og.html). */
export const SHARE_IMAGE = "https://static.wixstatic.com/media/2b0d8b_2835b988c1a74e3984f91dc892df70bc~mv2.png";
/** Google Search Console ownership token, copied from the site's Wix SEO settings. */
export const GOOGLE_SITE_VERIFICATION = "82fIeiqM6YnqvJjBxL_s5zyqhGJO5DcXKbETbQLroCI";

/** Absolute canonical URL for a path: no query, no trailing slash except the root. */
export function canonicalUrl(pathname: string): string {
  const p = pathname.replace(/\/+$/, "");
  return p ? `${SITE_URL}${p}` : `${SITE_URL}/`;
}

export function structuredData(description: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#isletme`,
        name: SITE_NAME,
        description,
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/icons/icon-512.png`,
        image: SHARE_IMAGE,
        email: EMAIL,
        telephone: OFFICES.map((o) => o.tel),
        foundingDate: "1982",
        areaServed: ["TR", "CH", "DE", "US", "GB"],
        knowsLanguage: "tr",
        contactPoint: [
          { "@type": "ContactPoint", contactType: "customer service", telephone: `+${WHATSAPP_NUMBER}`, email: EMAIL, availableLanguage: ["tr"] },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Tercüme hizmetleri",
          itemListElement: SERVICES.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.text } })),
        },
      },
      // Wix adds its own WebSite and LocalBusiness blocks from the site settings; no WebSite node here.
    ],
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: canonicalUrl(it.path) })),
  };
}

export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
