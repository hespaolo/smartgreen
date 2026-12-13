import type { MetadataRoute } from "next";
import { IS_PREVIEW, LOCALES, ROUTE_IDS, ROUTES, SITE_URL } from "@/i18n/routes";

/* Rendered once at build time: the site ships as a static export. */
export const dynamic = "force-static";

/* Every indexable page, both locales, straight from the route map. hreflang
   stays in the page <head> only (see lib/metadata.ts), so no alternates here.
   The brand guidelines are noindex and left out; a preview lists nothing. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (IS_PREVIEW) return [];
  return ROUTE_IDS.filter((id) => id !== "brand").flatMap((id) =>
    LOCALES.map((locale) => ({
      url: `${SITE_URL}${ROUTES[id][locale]}`,
      priority: id === "home" ? 1 : 0.7,
    })),
  );
}
