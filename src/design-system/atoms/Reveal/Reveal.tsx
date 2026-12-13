"use client";
import { useEffect, useRef, type ReactNode } from "react";

/* Scroll reveal. Motivated: it sequences a band so the eye lands on the
   statement before the supporting copy. IntersectionObserver, never a scroll
   listener. Collapses to static under prefers-reduced-motion, where every
   duration token is already zero. */
export function Reveal({ children, index = 0, as: Tag = "div" }: {
  children: ReactNode; index?: number; as?: "div" | "li" | "section";
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.revealed = "true";
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.revealed = "true";
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    // @ts-expect-error polymorphic ref across the three allowed tags
    <Tag ref={ref} className="sg-reveal" style={{ ["--reveal-index"]: index }}>
      {children}
    </Tag>
  );
}
