"use client";
import { useEffect, useRef, type ReactNode } from "react";
import styles from "./PartnersBand.module.css";

/* The marquee's motor. It never pauses on its own: a drag or a horizontal
   wheel moves the strip by hand, and the moment the hand lets go the strip
   carries on from where it was left. The offset wraps at half the track (the
   list is there twice), so the loop has no end in either direction. Vertical
   swipes stay with the page (touch-action: pan-y). Under reduced motion the
   motor never starts and the CSS lays the logos out still. */
const SPEED = 40; /* px per second */

export function PartnersMarquee({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current, tr = track.current;
    if (!el || !tr || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let x = 0, last = performance.now(), raf = 0;
    let held: { id: number; from: number; at: number } | null = null;
    const wrap = () => {
      const half = tr.scrollWidth / 2;
      if (half > 0) x = ((x % half) + half) % half;
    };
    const paint = () => { tr.style.transform = `translate3d(${-x}px,0,0)`; };
    const tick = (now: number) => {
      const dt = Math.min(now - last, 64) / 1000;
      last = now;
      if (!held) { x += SPEED * dt; wrap(); paint(); }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const down = (e: PointerEvent) => {
      held = { id: e.pointerId, from: e.clientX, at: x };
    };
    const move = (e: PointerEvent) => {
      if (!held || e.pointerId !== held.id) return;
      const dx = e.clientX - held.from;
      if (Math.abs(dx) > 4 && !el.hasPointerCapture(e.pointerId)) el.setPointerCapture(e.pointerId);
      x = held.at - dx; wrap(); paint();
    };
    const up = (e: PointerEvent) => {
      if (held && e.pointerId === held.id) held = null;
    };
    /* Only sideways wheel moves the strip; a vertical one scrolls the page. */
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      x += e.deltaX; wrap(); paint();
    };

    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("wheel", wheel, { passive: false });
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("wheel", wheel);
    };
  }, []);

  return (
    <div id="div-11-partners-marquee" ref={root} className={styles.marquee}>
      <div ref={track} className={styles.track}>{children}</div>
    </div>
  );
}
