"use client";
import { useEffect, useRef, useState } from "react";
import { Photo } from "@/design-system/atoms/Photo/Photo";
import { StepIcon, type StepKey } from "@/design-system/atoms/StepIcon/StepIcon";
import type { MediaId } from "@/media/manifest.generated";
import styles from "./MethodBand.module.css";

export type ProcessStep = { key: StepKey; label: string; body: string; imageAlt: string; image: MediaId };

/* The scroll-driven part of band 4. On desktop the photograph sticks while
   the steps scroll past, and whichever step crosses the middle of the
   viewport becomes active: its photo fades in and the rail segments above it
   turn solid. On a phone the same list is a vertical timeline, every step
   fully visible, and the photographs are left out.
 *
   IntersectionObserver on a thin band at mid viewport, never a scroll
   listener. Under reduced motion nothing fades: the first photo stays and
   every step is shown at full strength. */
export function ProcessSteps({ steps, idPrefix }: { steps: ProcessStep[]; idPrefix: string }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    for (const el of refs.current) if (el) io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className={styles.grid}>
      <div className={styles.media} aria-hidden="true">
        <div className={styles.stage}>
          {steps.map((s, i) => (
            <div key={s.key} className={styles.frame} data-active={i === active || undefined}>
              <Photo id={s.image} alt={s.imageAlt} sizes="(max-width: 899px) 1px, 38vw" />
            </div>
          ))}
          <span className={styles.counter}>
            {String(active + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
          </span>
        </div>
      </div>

      <ol className={styles.list}>
        {steps.map((s, i) => (
          <li
            key={s.key}
            id={`${idPrefix}-${s.key}`}
            ref={(el) => { refs.current[i] = el; }}
            data-index={i}
            data-active={i === active || undefined}
            data-done={i < active || undefined}
            className={styles.step}
          >
            <span className={styles.marker}><StepIcon step={s.key} /></span>
            <div className={styles.text}>
              <span className={styles.num} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h3 className={styles.label}>{s.label}</h3>
              <p className={styles.body}>{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
