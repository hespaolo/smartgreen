"use client";
import { useEffect, useRef, useState } from "react";
import { Photo } from "@/design-system/atoms/Photo/Photo";
import { TEAM_CLIPS, type TeamClip } from "@/media/clips.generated";
import type { MediaId } from "@/media/manifest.generated";
import styles from "./ClipCard.module.css";

/* A MediaCard whose frame is a short silent clip from the team's phones.
 *
 * The poster is an ordinary Photo and stays underneath, so the card reads
 * complete before any video arrives and whenever none does. The clip is only
 * fetched once the card is near the screen, plays muted in a loop while it is
 * on screen, and fades in over the poster once it is actually playing. Same
 * refusals as the hero loop: reduced motion, Data Saver or a 2g connection
 * mean the poster alone. The clip is decoration of the caption beside it, so
 * it is hidden from assistive tech; the poster carries the alt. */
export function ClipCard({
  clip, posterId, alt, kicker, title, body, id,
}: {
  clip: TeamClip; posterId: MediaId; alt: string;
  kicker?: string; title: string; body?: string; id?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const stem = TEAM_CLIPS[clip];

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }).connection;
    const el = ref.current;
    if (!el || reduce || conn?.saveData || /2g/.test(conn?.effectiveType ?? "")) return;

    let loaded = false;
    const onPlaying = () => setReady(true);
    el.addEventListener("playing", onPlaying);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting && !document.hidden) {
          if (!loaded) { el.load(); loaded = true; }
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      /* A little ahead of the viewport, so the clip is running by the time
         the card is fully in view. */
      { rootMargin: "200px 0px", threshold: 0.01 },
    );
    io.observe(el);
    const onVis = () => { if (document.hidden) el.pause(); };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      el.removeEventListener("playing", onPlaying);
      document.removeEventListener("visibilitychange", onVis);
      io.disconnect();
    };
  }, []);

  return (
    <figure id={id} className={styles.root}>
      <div className={styles.frame}>
        <Photo id={posterId} alt={alt} sizes="(max-width: 767px) 80vw, 22rem" className={styles.img} />
        <video
          ref={ref}
          className={styles.video}
          data-ready={ready || undefined}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src={`/media/video/${stem}.webm`} type="video/webm" />
          <source src={`/media/video/${stem}.mp4`} type="video/mp4" />
        </video>
      </div>
      <figcaption className={styles.caption}>
        {kicker ? <span className={styles.kicker}>{kicker}</span> : null}
        <h3 className={styles.title}>{title}</h3>
        {body ? <p className={styles.body}>{body}</p> : null}
      </figcaption>
    </figure>
  );
}
