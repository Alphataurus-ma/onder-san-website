import { EMAIL, OFFICES, WHATSAPP_NUMBER } from "./contact";
import { SERVICES } from "./services";

// SEO values for the head; every page carries its own tags (layouts/Layout.astro).
export const SITE_URL = "https://www.ondersantercume.com.tr";
export const SITE_NAME = "Önder San Tercüme";
/** 1200×630 share image, public/og-image.png (source: design/share/og.html). */
export const SHARE_IMAGE = `${SITE_URL}/og-image.png`;
/** Google Search Console ownership token (HTML-tag method), carried over from the old Wix site. */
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
        // Google takes the site name shown in results from this WebSite entry.
        "@type": "WebSite",
        "@id": `${SITE_URL}/#site`,
        name: SITE_NAME,
        alternateName: ["Önder San", "ondersantercume.com.tr"],
        url: `${SITE_URL}/`,
        inLanguage: "tr",
        publisher: { "@id": `${SITE_URL}/#isletme` },
      },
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
