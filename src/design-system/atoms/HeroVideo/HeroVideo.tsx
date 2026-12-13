"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./HeroVideo.module.css";
import { MEDIA, HERO_VIDEO_VERSION, type MediaId } from "@/media/manifest.generated";

/* The hero loop, layered OVER the still rather than replacing it.
 *
 * The still underneath stays the LCP element: it is AVIF, preloaded and
 * fetchpriority=high, and nothing here touches it. The video is created after
 * mount, loads at idle and fades in once it is actually playing. So the
 * headline is paintable in half a second whatever the network does, and the
 * video is a layer on top that either arrives or does not.
 *
 * Frame 0 of the loop IS the still, by construction in build-hero-video.mjs,
 * so the handover is invisible rather than a cut between two images.
 *
 * It declines to load at all when the visitor has asked for less: reduced
 * motion, Data Saver, or a connection that reports 2g. And it pauses when
 * scrolled away or when the tab is hidden, because a loop that keeps decoding
 * off screen is just battery. */
export function HeroVideo({ className, name = "hero", posterId = "img-01-hero" }: {
  className?: string;
  /* The loop's file stem in public/media/video, as build-hero-video.mjs names it. */
  name?: "hero" | "storia" | "unisciti";
  /* The still underneath, whose crop the video has to match. */
  posterId?: MediaId;
}) {
  const focal = MEDIA[posterId]?.focal;
  const ref = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }).connection;
    if (reduce || conn?.saveData || /2g/.test(conn?.effectiveType ?? "")) return;

    const el = ref.current;
    if (!el) return;

    const load = () => {
      el.load();
      el.play().catch(() => {});
    };
    /* requestIdleCallback is still missing on Safari, so fall back to a timer. */
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(load, { timeout: 1500 });
    } else {
      setTimeout(load, 300);
    }

    const onPlaying = () => setReady(true);
    el.addEventListener("playing", onPlaying);

    /* Off screen or backgrounded means paused. */
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting && !document.hidden) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.05 },
    );
    io.observe(el);
    const onVis = () => {
      if (document.hidden) el.pause();
      else if (el.getBoundingClientRect().bottom > 0) el.play().catch(() => {});
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      el.removeEventListener("playing", onPlaying);
      document.removeEventListener("visibilitychange", onVis);
      io.disconnect();
    };
  }, []);

  return (
    <video
      ref={ref}
      className={[styles.video, className].filter(Boolean).join(" ")}
      /* The same crop as the still underneath, read from the same manifest
         entry, so the handover from poster to video cannot shift the frame. */
      style={focal ? { objectPosition: `${focal.x * 100}% ${focal.y * 100}%` } : undefined}
      data-ready={ready || undefined}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
    >
      {/* A phone never needs 1920 of a background layer. */}
      <source src={`/media/video/${name}-1280.webm?v=${HERO_VIDEO_VERSION}`} type="video/webm" media="(max-width: 899px)" />
      <source src={`/media/video/${name}-1280.mp4?v=${HERO_VIDEO_VERSION}`} type="video/mp4" media="(max-width: 899px)" />
      <source src={`/media/video/${name}-1600.webm?v=${HERO_VIDEO_VERSION}`} type="video/webm" />
      <source src={`/media/video/${name}-1600.mp4?v=${HERO_VIDEO_VERSION}`} type="video/mp4" />
    </video>
  );
}
