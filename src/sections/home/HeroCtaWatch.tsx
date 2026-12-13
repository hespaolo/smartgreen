"use client";
import { useEffect } from "react";

/* Tells the header when the hero's own quote button has scrolled away, so
   the header's copy of it only appears once it is not already on screen.
   The header hides its button by CSS whenever this page has the hero (see
   SiteHeader.module.css), so there is no flash before this runs. */
export function HeroCtaWatch({ targetId }: { targetId: string }) {
  useEffect(() => {
    const el = document.getElementById(targetId);
    const root = document.documentElement;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) root.removeAttribute("data-hero-cta");
      else root.setAttribute("data-hero-cta", "out");
    });
    io.observe(el);
    return () => { io.disconnect(); root.removeAttribute("data-hero-cta"); };
  }, [targetId]);
  return null;
}
