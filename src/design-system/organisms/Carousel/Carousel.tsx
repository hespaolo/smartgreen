"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { createVelocityTracker } from "@/lib/spring";
import { Arrow } from "@/design-system/atoms/Arrow/Arrow";
import styles from "./Carousel.module.css";

/* A horizontal rail that is a real scroll container, not a scroll hijack.
 *
 * docs/principi.md §3 rules out taking over the page's vertical scroll. This does
 * the opposite: it is a native overflow region with scroll snapping, so a
 * phone flicks it with the platform's own physics and a keyboard arrows
 * through it, and nothing about the page scroll changes.
 *
 * The pointer drag is a desktop affordance only: touch already works without
 * it, and it is skipped for coarse pointers so it can never fight the
 * browser's own touch handling. */
export function Carousel({
  children, label, prevLabel, nextLabel, id, gridOnDesktop = false,
}: {
  children: React.ReactNode;
  label: string; prevLabel: string; nextLabel: string; id?: string;
  /* From 900px up, lay every card out in one row and drop the controls:
     for a short, fixed set (the five values) that fits the width. */
  gridOnDesktop?: boolean;
}) {
  const rail = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLSpanElement>(null);
  const frame = useRef(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  /* The bar is written straight onto the node, inside one animation frame.
     Re-rendering React on every scroll event is what made the rail stutter on
     a phone: sixty renders a second to move a thumb a few pixels. Only the two
     booleans the arrows need go through state, and only when they flip. */
  const measure = useCallback(() => {
    const el = rail.current;
    if (!el || frame.current) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const max = el.scrollWidth - el.clientWidth;
      const p = max > 0 ? el.scrollLeft / max : 0;
      const t = thumb.current;
      if (t) {
        /* The thumb is as wide a share of the track as the viewport is of the
           rail, so it reports how much of the row is in front of you. */
        t.style.setProperty("--w", `${max > 0 ? (el.clientWidth / el.scrollWidth) * 100 : 100}%`);
        t.style.setProperty("--p", `${p}`);
      }
      setAtStart(el.scrollLeft < 4);
      setAtEnd(el.scrollLeft > max - 4);
    });
  }, []);

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    measure();
    /* The scroll event on an overflow container is not the banned page scroll
       listener: it is passive, scoped to this element, and only updates a
       progress bar. */
    el.addEventListener("scroll", measure, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", measure);
      ro.disconnect();
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, [measure]);

  const step = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const by = first ? first.getBoundingClientRect().width + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: by * dir, behavior: "smooth" });
  };

  /* Drag to pan, fine pointers only. */
  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const tracker = createVelocityTracker();
    let down = false, moved = false, startX = 0, startScroll = 0;

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      down = true; moved = false;
      startX = e.clientX; startScroll = el.scrollLeft;
      tracker.reset(); tracker.add(e.clientX);
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!moved) {
        if (Math.abs(dx) < 6) return;
        moved = true;
        el.setPointerCapture(e.pointerId);
        el.dataset.dragging = "true";
      }
      tracker.add(e.clientX);
      el.scrollLeft = startScroll - dx;
      e.preventDefault();
    };
    const onUp = (e: PointerEvent) => {
      if (!down) return;
      down = false;
      if (!moved) return;
      delete el.dataset.dragging;
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
      /* Hand the flick to the platform: let snapping settle it rather than
         animating scrollLeft by hand and fighting the scroller. */
      const v = tracker.velocity();
      if (Math.abs(v) > 120) {
        el.scrollBy({ left: -v * 0.22, behavior: "smooth" });
      }
      /* A drag must not also fire the link underneath. */
      const swallow = (ev: Event) => { ev.preventDefault(); ev.stopPropagation(); };
      el.addEventListener("click", swallow, { capture: true, once: true });
      setTimeout(() => el.removeEventListener("click", swallow, { capture: true }), 0);
    };

    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove, { passive: false });
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    return () => {
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return (
    <div id={id} className={styles.root} data-grid-desktop={gridOnDesktop || undefined}>
      {/* Remembered: Back returns to the card that was showing. */}
      <div
        ref={rail}
        id={`${id}-rail`}
        data-remember-scroll=""
        className={styles.rail}
        role="region"
        aria-label={label}
        tabIndex={0}
      >
        {children}
      </div>

      <div className={styles.controls}>
        <div className={styles.track} aria-hidden="true">
          <span ref={thumb} className={styles.thumb} />
        </div>
        <div className={styles.buttons}>
          <button type="button" className={styles.arrow} onClick={() => step(-1)} disabled={atStart} aria-label={prevLabel}>
            <Arrow direction="left" />
          </button>
          <button type="button" className={styles.arrow} onClick={() => step(1)} disabled={atEnd} aria-label={nextLabel}>
            <Arrow />
          </button>
        </div>
      </div>
    </div>
  );
}
