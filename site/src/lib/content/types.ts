export type Faq = { q: string; a: string };
export type Section = { h: string; p?: string[]; list?: string[] };

/** One SEO landing page: a service or a language. */
export type LandingPage = {
  slug: string;
  /** <title>, ≤ 60 characters. */
  title: string;
  /** meta description, ≤ 155 characters. */
  description: string;
  kicker: string;
  h1: string;
  intro: string;
  sections: Section[];
  faqs: Faq[];
};
