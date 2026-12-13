"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { KEEP_SCROLL } from "@/design-system/molecules/LocaleToggle/LocaleToggle";
import { installScrollMemory, settleAfterNavigation, restoreOnLoad } from "@/lib/scrollMemory";

/* A reload opens the page at the top. Back and Forward return the reader to
 * where they were on that page (src/lib/scrollMemory.ts).
 *
 * Browsers restore the previous scroll position on reload, which on this site
 * drops the visitor back into the middle of a band with no context. Manual
 * restoration hands that decision to us: we take the top. A URL carrying a
 * hash is left alone, so a deep link still lands on its own section.
 *
 * In app router, scroll on client navigation is Next's own business and this
 * does not touch it, with one exception: the language toggle leaves the
 * position it was read at, and the same page in the other language opens
 * exactly there rather than at the top. */
export function ScrollReset() {
  const pathname = usePathname();
  const first = useRef(true);

  /* Every page change inside the app: restore after Back, or resume
     recording after a link. */
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    settleAfterNavigation();
  }, [pathname]);

  useEffect(() => installScrollMemory(), []);

  useEffect(() => {
    if (!("scrollRestoration" in window.history)) return;
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    let kept: string | null = null;
    try {
      kept = sessionStorage.getItem(KEEP_SCROLL);
      if (kept !== null) sessionStorage.removeItem(KEEP_SCROLL);
    } catch { /* private mode */ }

    let raf = 0;
    if (kept !== null) {
      const y = Number(kept);
      /* The router does its own jump once the new page has rendered, and an
         image settling changes the height again. So the position is re-applied
         for a few frames rather than once, and the reader's own scroll ends
         it immediately. */
      const deadline = performance.now() + 400;
      let stop = false;
      const release = () => { stop = true; };
      window.addEventListener("wheel", release, { passive: true, once: true });
      window.addEventListener("touchstart", release, { passive: true, once: true });
      const hold = () => {
        if (stop) return;
        if (Math.abs(window.scrollY - y) > 1) window.scrollTo(0, y);
        if (performance.now() < deadline) raf = requestAnimationFrame(hold);
      };
      raf = requestAnimationFrame(hold);
    } else if (restoreOnLoad()) {
      /* A full document load reached with Back or Forward, e.g. from Terra
         back to the home when the browser did not keep the page cached. */
    } else if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
    return () => {
      window.history.scrollRestoration = previous;
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
