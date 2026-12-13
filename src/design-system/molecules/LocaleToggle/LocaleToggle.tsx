"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALES, ROUTES, ROUTE_IDS, type Locale } from "@/i18n/routes";
import styles from "./LocaleToggle.module.css";

/* A plain text toggle, not a dropdown, because there are exactly two
   languages and both are primary audiences: Italian for recruitment at the
   Politecnico, English for international partners.
 *
   Switching language is the same page in other words, so the reader keeps
   their place: the scroll position is handed to the next document, which
   picks it up in ScrollReset, and base.css dissolves one document into the
   other. The other language is fetched on the first hint of intent, a hover
   or a finger landing on the link, so by the time the tap completes the
   document is usually already in the cache. */
export const KEEP_SCROLL = "sg-keep-scroll";

/* One <link rel=prefetch> per target, added once. Next's own prefetch speaks
   the router's payload format, which is no use here: this navigation replaces
   the document, so what has to be warm is the HTML itself. */
const prefetched = new Set<string>();
function prefetch(href: string) {
  if (prefetched.has(href)) return;
  prefetched.add(href);
  const link = document.createElement("link");
  link.rel = "prefetch";
  link.as = "document";
  link.href = href;
  document.head.appendChild(link);
}
export function LocaleToggle({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  const clean = pathname.replace(/\/$/, "") || "/";
  const currentId = ROUTE_IDS.find((id) => ROUTES[id].it === clean || ROUTES[id].en === clean);

  return (
    <div className={styles.root}>
      <span className="sg-visually-hidden">{label}</span>
      {LOCALES.map((l, i) => {
        const target = currentId ? ROUTES[currentId][l] : l === "it" ? "/" : "/en";
        const active = l === locale;
        return (
          <span key={l} className={styles.item}>
            {i > 0 ? <span aria-hidden="true" className={styles.sep}>/</span> : null}
            {active ? (
              <span className={styles.active} aria-current="true">{l.toUpperCase()}</span>
            ) : (
              <Link
                href={target}
                hrefLang={l}
                className={styles.link}
                onPointerEnter={() => prefetch(target)}
                onTouchStart={() => prefetch(target)}
                onFocus={() => prefetch(target)}
                onClick={() => {
                  try { sessionStorage.setItem(KEEP_SCROLL, String(Math.round(window.scrollY))); } catch { /* private mode */ }
                }}
              >
                {l.toUpperCase()}
              </Link>
            )}
          </span>
        );
      })}
    </div>
  );
}
