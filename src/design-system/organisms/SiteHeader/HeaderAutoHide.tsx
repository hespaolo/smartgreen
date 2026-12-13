"use client";
import { useEffect } from "react";

/* On phones the header rides along with the page: scrolling down slides it
   away to give the reading room back, the first move up brings it back,
   because a move up is the reader looking for the way out.
 *
 * Driven by one attribute on <html> (data-header="hidden"), read by
 * SiteHeader.module.css. Desktop keeps the static header and never sees the
 * attribute take effect.
 *
 * Small movements are ignored so a finger resting on the glass does not make
 * the bar flicker, the top of the page always shows it, the iOS rubber band
 * past the bottom is not mistaken for a move up, and it never hides while
 * the menu sheet is open. */
const THRESHOLD = 8;

export function HeaderAutoHide() {
  useEffect(() => {
    const root = document.documentElement;
    const mobile = window.matchMedia("(max-width: 1023px)");
    let last = window.scrollY;
    let travel = 0;
    let frame = 0;

    const set = (hidden: boolean) => {
      if (hidden) root.dataset.header = "hidden";
      else delete root.dataset.header;
    };

    const measure = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const header = document.getElementById("sec-header")?.offsetHeight ?? 60;
      const dy = y - last;
      last = y;

      if (!mobile.matches || document.querySelector("dialog[open]")) { set(false); return; }
      if (y <= header) { travel = 0; set(false); return; }
      /* Rubber band: outside the scrollable range the numbers bounce. */
      if (y < 0 || y > max - 1) return;

      /* Accumulate in one direction; a change of direction starts over. */
      travel = Math.sign(dy) === Math.sign(travel) ? travel + dy : dy;
      if (travel > THRESHOLD) set(true);
      else if (travel < -THRESHOLD) set(false);
    };

    const onScroll = () => { if (!frame) frame = requestAnimationFrame(measure); };
    const onChange = () => { if (!mobile.matches) set(false); };

    window.addEventListener("scroll", onScroll, { passive: true });
    mobile.addEventListener("change", onChange);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      mobile.removeEventListener("change", onChange);
      set(false);
    };
  }, []);
  return null;
}
