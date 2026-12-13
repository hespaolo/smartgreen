/* The single source of truth for every URL on the site. Nav, footer, the
   language toggle, hreflang and the sitemap all read this map, and no
   component ever writes a literal href. scripts/check/routes-filesystem.mjs
   asserts a bijection between this map and src/app/**\/page.tsx. */

export const LOCALES = ["it", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "it";

type NavSlot = number | "action" | false;

export const ROUTES = {
  home:     { it: "/",           en: "/en",           nav: false as NavSlot },
  progetti: { it: "/progetti",   en: "/en/projects",  nav: 2 as NavSlot },
  storia:   { it: "/storia",     en: "/en/story",     nav: 3 as NavSlot },
  serre:    { it: "/serre",      en: "/en/greenhouses", nav: 4 as NavSlot },
  /* One page per greenhouse, its 3D model full screen. Reached from /serre. */
  serraTerra1: { it: "/serre/terra-1", en: "/en/greenhouses/terra-1", nav: false as NavSlot },
  terra:    { it: "/terra",      en: "/en/terra",     nav: 5 as NavSlot },
  spazio:   { it: "/spazio",     en: "/en/space",     nav: 6 as NavSlot },
  unisciti: { it: "/unisciti",   en: "/en/join",      nav: "action" as NavSlot },
  contatti: { it: "/contatti",   en: "/en/contact",   nav: false as NavSlot },
  metodo:   { it: "/metodo",     en: "/en/method",    nav: false as NavSlot },
  /* Reference, not navigation: reached from the footer. */
  brand:    { it: "/linee-guida", en: "/en/brand-guidelines", nav: false as NavSlot },
} as const;

export type RouteId = keyof typeof ROUTES;
export const ROUTE_IDS = Object.keys(ROUTES) as RouteId[];

export function href(id: RouteId, locale: Locale): string {
  return ROUTES[id][locale];
}

/** Every URL in the set references the complete set including itself. */
export function alternates(id: RouteId): Record<Locale, string> {
  return { it: ROUTES[id].it, en: ROUTES[id].en };
}

/** Nav items in order. Writing to us is the right-aligned action link. */
export const navItems = ROUTE_IDS
  .filter((id) => typeof ROUTES[id].nav === "number")
  .sort((a, b) => (ROUTES[a].nav as number) - (ROUTES[b].nav as number));

export const actionItem: RouteId = "unisciti";

/* The nav label for every route, built from the messages file. Typed as a
   complete record, so a route added to the map above without a matching
   nav key fails the build. */
export function navLabels(nav: Record<RouteId, string>): Record<RouteId, string> {
  return nav;
}

/** The counterpart of the current route in the other locale. */
export function otherLocale(locale: Locale): Locale {
  return locale === "it" ? "en" : "it";
}

export function routeIdFromPath(path: string): RouteId | null {
  const clean = path.replace(/\/$/, "") || "/";
  for (const id of ROUTE_IDS) {
    if (ROUTES[id].it === clean || ROUTES[id].en === clean) return id;
  }
  return null;
}

/* The site's own address, for canonical, hreflang, og:url and the sitemap.
   NEXT_PUBLIC_SITE_URL is the final domain, https://www.smartgreen.to, set in
   the committed .env.production. Until it is set, the build names
   the address it is actually served from (Render's own variable, else the
   Render static site), never a placeholder domain Google would follow. */
const FINAL_URL = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || undefined;
export const SITE_URL =
  FINAL_URL ??
  (process.env.RENDER_EXTERNAL_URL?.replace(/\/$/, "") || undefined) ??
  "https://sito-smartgreen.onrender.com";

/* A share link for feedback is not the live site. When this is on, every page
   emits noindex and robots.txt disallows everything, so a preview can never be
   indexed and then compete with the real site for the same content. Set
   NEXT_PUBLIC_PREVIEW=1 for tunnels. A build without NEXT_PUBLIC_SITE_URL is a
   preview too: the onrender.com address is temporary, and pages indexed there
   would have to be moved to the final domain later. Setting the final domain
   is what opens the site to search engines. */
export const IS_PREVIEW = process.env.NEXT_PUBLIC_PREVIEW === "1" || !FINAL_URL;
