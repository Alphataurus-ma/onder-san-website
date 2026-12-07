// Old Wix Editor URLs (read from the parent site's page list on 2026-12-02) → their place on the
// new one-page site. The same redirects also exist in the dashboard's URL Redirect Manager; this
// copy runs in the frontend because the domain is served by this project during the migration.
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
