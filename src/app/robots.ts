import type { MetadataRoute } from "next";
import { IS_PREVIEW, SITE_URL } from "@/i18n/routes";

/* Rendered once at build time: the site ships as a static export. */
export const dynamic = "force-static";

/* A preview exists to collect feedback, not traffic. */
export default function robots(): MetadataRoute.Robots {
  if (IS_PREVIEW) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    /* The brand book PDF is for partners; a static site cannot send it a
       noindex header, so it is kept out of the crawl instead. */
    rules: [{ userAgent: "*", allow: "/", disallow: "/brand/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
