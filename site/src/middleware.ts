import { defineMiddleware } from "astro:middleware";
import { legacyTarget } from "./lib/legacy-redirects";

// 301s for the old Editor site's URLs (see lib/legacy-redirects.ts).
export const onRequest = defineMiddleware((context, next) => {
  const to = legacyTarget(context.url.pathname);
  if (to) return new Response(null, { status: 301, headers: { Location: to } });
  return next();
});
