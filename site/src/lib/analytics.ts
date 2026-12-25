// Google Analytics 4 for ondersantercume.com.tr. GA loads only after the visitor accepts
// analytics cookies in the consent banner (components/CookieConsent.astro); until then no
// Google script runs and no cookie is set. The choice is kept in localStorage under CONSENT_KEY.
export const GA_MEASUREMENT_ID = "G-3D2JDCLPYS";

export const CONSENT_KEY = "cerez-onayi";

export type ConsentChoice = "granted" | "denied";

/** The stored choice, or null when the visitor has not answered the banner yet. */
export function parseConsent(value: string | null | undefined): ConsentChoice | null {
  return value === "granted" || value === "denied" ? value : null;
}
