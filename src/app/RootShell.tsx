import type { ReactNode } from "react";
import { SiteHeader } from "@/design-system/organisms/SiteHeader/SiteHeader";
import { SiteFooter } from "@/design-system/organisms/SiteFooter/SiteFooter";
import { BrandScopeMarker } from "@/design-system/primitives/BrandScopeMarker";
import { ScrollReset } from "./ScrollReset";
import { SmoothScroll } from "./SmoothScroll";
import { PageTransition } from "./PageTransition";
import { Loader } from "@/design-system/atoms/Loader/Loader";
import { getMessages } from "@/i18n/locales";
import { fontVariables } from "@/styles/fonts";
import { SITE_URL, href, type Locale } from "@/i18n/routes";
import "@/styles/styles.css";

export type Brand = "green" | "greenspace" | "terra";

/* One shell, four root layouts: one per locale per brand. Each locale needs
   its own <html lang>, and each brand needs its own <html data-brand>, which
   is why the app uses route groups rather than a [locale] segment and a
   rewriting proxy.
 *
   Smart Greenspace and Smart Green Terra are whole surfaces, not bands
   inside another one. On their own pages the scope sits on <html>, so the
   header, the footer and every token flip together and the two logo marks
   never meet in one document.
   That is a stronger reading of the "never share a surface" rule than the
   earlier one, where the chrome stayed in the parent brand around an inverted
   page body. */
/* Runs before first paint and decides whether the splash plays. Only on the
   home page (/ and /en), and only when the reader enters the site there or
   reloads it: arriving from another page of the site skips it, whether that
   was an in-app link (the shell never remounts) or a full load such as
   coming back from Terra or Spazio (same origin referrer). */
const SPLASH_GATE = `try{var p=location.pathname.replace(/\\.html$/,"").replace(/\\/(index)?$/,"")||"/";var n=performance.getEntriesByType("navigation")[0];var reload=!!n&&n.type==="reload";var inside=false;try{inside=!!document.referrer&&new URL(document.referrer).origin===location.origin}catch(e){}if((p==="/"||p==="/en")&&(reload||!inside))document.documentElement.dataset.splash="on"}catch(e){}`;

/* Who publishes the site, for search engines: the organisation, its logo and
   its place at the Politecnico, plus the site itself in this locale. No email
   or social profiles yet: contacts.ts still holds placeholders, and a wrong
   sameAs is worse than none. */
function structuredData(locale: Locale, description: string) {
  const org = `${SITE_URL}/#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": org,
        name: "SmartGreen",
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/icon.png`,
        description,
        memberOf: {
          "@type": "CollegeOrUniversity",
          name: "Politecnico di Torino",
          url: "https://www.polito.it",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}${href("home", locale)}#website`,
        url: `${SITE_URL}${href("home", locale)}`,
        name: "SmartGreen",
        inLanguage: locale,
        publisher: { "@id": org },
      },
    ],
  };
}

export function RootShell({
  locale, brand = "green", children,
}: { locale: Locale; brand?: Brand; children: ReactNode }) {
  const t = getMessages(locale);
  const unit = brand !== "green";

  const shell = (
    <html
      lang={locale}
      className={fontVariables}
      data-brand={unit ? brand : undefined}
      /* data-splash is written by SPLASH_GATE before React arrives. */
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content={unit ? "dark" : "light"} />
        {/* Dark Reader would invert the page ground, the panels and the
            measured photo scrims. The site already declares its own scheme. */}
        <meta name="darkreader-lock" />
        <script dangerouslySetInnerHTML={{ __html: SPLASH_GATE }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData(locale, t.meta.home.description)).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body>
        {/* Opening splash, 1.5s, home only (SPLASH_GATE). It lifts in CSS,
            so it never waits on the scripts. The page renders underneath and stays in the document
            for crawlers and screen readers. See base.css. */}
        <div id="div-splash" className="sg-splash" aria-hidden="true">
          <Loader size={96} />
        </div>
        <ScrollReset />
        <SmoothScroll />
        <a href="#main" className="skip">{t.nav.skip}</a>
        <SiteHeader locale={locale} t={t} brand={brand} />
        <main id="main"><PageTransition>{children}</PageTransition></main>
        <SiteFooter locale={locale} t={t} brand={brand} />
      </body>
    </html>
  );

  /* The marker is what tells the Logo guard which mark is legal here. */
  return unit ? <BrandScopeMarker brand={brand}>{shell}</BrandScopeMarker> : shell;
}
