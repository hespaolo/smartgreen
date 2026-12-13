import type { Metadata } from "next";
import { alternates, href, IS_PREVIEW, SITE_URL, type Locale, type RouteId } from "@/i18n/routes";
import { getMessages } from "@/i18n/locales";

/* Self-referencing hreflang plus a self-referencing canonical on every page,
   absolute URLs, emitted from one place. No x-default: docs/principi.md §9 is
   explicit that omitting it is safer than pointing it at the wrong page, and
   two locales both covered is exactly the case where it is optional.
   Deliberately NOT duplicated into the sitemap: one delivery mechanism. */
/* The share card: the hero's strawberry tank cropped to 1200x630
   (public/og.jpg), the size every platform shows large. */
const OG_IMAGE = { url: "/og.jpg", width: 1200, height: 630 };

export function pageMetadata(routeId: RouteId, locale: Locale): Metadata {
  const t = getMessages(locale);
  const key = routeId as keyof typeof t.meta;
  const entry = t.meta[key];
  const copy =
    typeof entry === "object" && entry !== null && "title" in entry
      ? (entry as { title: string; description: string })
      : { title: t.meta.siteName, description: "" };

  const alt = alternates(routeId);
  return {
    metadataBase: new URL(SITE_URL),
    title: routeId === "home" ? copy.title : `${copy.title} · ${t.meta.siteName}`,
    description: copy.description,
    alternates: {
      canonical: href(routeId, locale),
      languages: { it: alt.it, en: alt.en },
    },
    ...(IS_PREVIEW
      ? { robots: { index: false, follow: false, nocache: true } }
      /* The brand guidelines are a reference for partners, not a page anyone
         searches for: kept out of the index, links still followed. */
      : routeId === "brand"
        ? { robots: { index: false, follow: true } }
        : {}),
    openGraph: {
      type: "website",
      locale: locale === "it" ? "it_IT" : "en_GB",
      siteName: t.meta.siteName,
      title: copy.title,
      description: copy.description,
      url: href(routeId, locale),
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.description,
      images: [OG_IMAGE.url],
    },
  };
}
