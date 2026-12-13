"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { smoothScrollTo } from "@/lib/smoothScroll";
import { rememberAndFreeze } from "@/lib/scrollMemory";
import { Loader } from "@/design-system/atoms/Loader/Loader";

/* Page to page inside the site: a slow dissolve through noise, the new page
 * surfaces through it, and
 * only then does it travel to the section the link named.
 *
 * The jump was the problem. "Entra nel team" points at a section halfway down
 * another page, so the reader was thrown from where they were reading to a
 * band with no context and no sense of having moved. Now the old page dims,
 * the new one arrives at its top, and the page walks down to the section, so
 * the move is legible.
 *
 * Only in-app links are touched. A language switch has its own cross document
 * dissolve, an external link, a new tab, a download and a modified click are
 * all left to the browser, and under reduced motion there is no fade and the
 * travel is instant. */
const PENDING_HASH = "sg-pending-hash";
const FADE_OUT = 560;

function clearLeaving() {
  delete document.documentElement.dataset.leaving;
}

function reduced() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* The header is static, so a section only needs to clear the page's own
   breathing room rather than a sticky bar. */
function scrollToHash(hash: string, smooth: boolean) {
  const el = document.getElementById(decodeURIComponent(hash.slice(1)));
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 16;
  if (smooth) smoothScrollTo(top);
  else window.scrollTo(0, top);
}

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const first = useRef(true);

  /* Leaving: catch the click before the router sees it, dim the page, then
     navigate. The hash is carried across by hand, because the router would
     otherwise land on the section with a jump of its own. */
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a) return;
      if (a.target === "_blank" || a.hasAttribute("download")) return;
      /* The locale toggle dissolves one document into the other instead. */
      if (a.hasAttribute("hrefLang") || a.hasAttribute("hreflang")) return;

      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;

      const samePage = url.pathname === window.location.pathname;
      if (samePage && !url.hash) return;

      e.preventDefault();

      /* A section on the page you are already reading: no fade, just travel. */
      if (samePage) {
        history.pushState(null, "", url.search + url.hash);
        /* Tell anything that reads the query, such as the form's preselected
           choice, that it changed without a navigation. */
        window.dispatchEvent(new Event("sg:urlchange"));
        scrollToHash(url.hash, !reduced());
        return;
      }

      if (url.hash) {
        try { sessionStorage.setItem(PENDING_HASH, url.hash); } catch { /* private mode */ }
      }
      /* Navigate WITHOUT the hash. Handed the fragment, the router lands on
         the section instantly and there is nothing left to travel; the
         fragment is put back in the address bar once the page has walked
         down to it. */
      /* Write down where the reader is on this page, so Back returns here. */
      rememberAndFreeze();
      const go = () => router.push(url.pathname + url.search);
      if (reduced()) { go(); return; }
      document.documentElement.dataset.leaving = "true";
      window.setTimeout(go, FADE_OUT);
      /* Never leave the veil up. If the router has not swapped the page by
         now, something went wrong and the reader must get the page back. A
         slow network gets the loader from 1s, so the limit can be generous. */
      window.setTimeout(clearLeaving, 8000);
    };

    /* Terra and Spazio have their own root layout, so going there is a full
       document load. Coming back, the browser restores this page from the
       back/forward cache exactly as it was left: veil up. Drop it whenever a
       page is shown again from history. */
    const onPageShow = (e: PageTransitionEvent) => { if (e.persisted) clearLeaving(); };
    const onPopState = () => clearLeaving();

    document.addEventListener("click", onClick, { capture: true });
    window.addEventListener("pageshow", onPageShow);
    window.addEventListener("popstate", onPopState);
    return () => {
      document.removeEventListener("click", onClick, { capture: true });
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("popstate", onPopState);
    };
  }, [router]);

  /* Arriving: drop the dimming, then walk down to the section that was asked
     for, once the new page has had a frame to lay itself out. */
  useEffect(() => {
    clearLeaving();
    if (first.current) { first.current = false; return; }

    let hash: string | null = null;
    try {
      hash = sessionStorage.getItem(PENDING_HASH);
      if (hash) sessionStorage.removeItem(PENDING_HASH);
    } catch { /* private mode */ }
    if (!hash) return;

    const smooth = !reduced();
    const target = hash;
    window.scrollTo(0, 0);
    const raf = requestAnimationFrame(() => {
      window.setTimeout(() => {
        scrollToHash(target, smooth);
        history.replaceState(null, "", window.location.pathname + window.location.search + target);
      }, smooth ? 600 : 0);
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  /* Keyed on the path so the fade in runs again on every page. */
  return (
    <>
      <div key={pathname} className="sg-page">{children}</div>
      <div id="div-page-veil" className="sg-veil" aria-hidden="true" />
      {/* Only shows when the swap outlasts the dissolve, see base.css. */}
      <div id="div-page-loader" className="sg-page-loader" aria-hidden="true">
        <Loader size={72} />
      </div>
    </>
  );
}
