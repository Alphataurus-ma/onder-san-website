// Old Wix Editor URLs (read from the parent site's page list on 2026-12-02) → their place on the
// new one-page site. Netlify serves these as 301s from netlify.toml; tests/legacy-redirects.test.ts
// checks that every rule here is in that file.
const EXACT: Record<string, string> = {
  "/blank": "/",
  "/blank-1": "/#hakkimizda",
  "/blank-2": "/#iletisim",
};
const PREFIX: [string, string][] = [["/services", "/#hizmetler"]];

/** The redirect target for an old path, or null. Trailing slashes and case are ignored. */
export function legacyTarget(pathname: string): string | null {
  const p = (pathname.replace(/\/+$/, "") || "/").toLowerCase();
  if (EXACT[p]) return EXACT[p];
  for (const [prefix, to] of PREFIX) if (p === prefix || p.startsWith(prefix + "/")) return to;
  return null;
}

/** The rules as Netlify `from`/`to` pairs: each exact path, and each prefix with and without `/*`. */
export function netlifyRules(): { from: string; to: string }[] {
  return [
    ...Object.entries(EXACT).map(([from, to]) => ({ from, to })),
    ...PREFIX.flatMap(([from, to]) => [{ from, to }, { from: `${from}/*`, to }]),
  ];
}
