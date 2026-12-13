"use client";
import { Fragment, useEffect, useRef, useState } from "react";
import { Container } from "@/design-system/primitives/Container";
import { sec, hdg } from "@/lib/ids";
import type { Locale } from "@/i18n/routes";
import type { Messages } from "@/i18n/locales";
import styles from "./PurposeBand.module.css";

/* Band 2, the motto. The statement assembles from dust, the Thanos snap run
   backwards: every letter starts scattered, turned and out of focus, and
   settles into place on its own slightly different beat. Then the paragraph
   arrives word by word.
 *
   Played once, when the band enters the viewport, rather than scrubbed by
   scroll: a transition the browser runs on its own clock is smoother than
   one tied to the wheel. The text is visible by default and is only hidden
   once JavaScript has armed the effect, so a reader without JS, a crawler
   or a screenshot always gets the words. Reduced motion never arms it. */

/* Deterministic scatter, so the server and the client render the same.
   Rounded to three decimals: Math.sin can differ in the last digits between
   the server's V8 and the browser's, and a full precision value then fails
   hydration. */
const rand = (n: number) => { const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453; return Math.round((x - Math.floor(x)) * 1000) / 1000; };

export function PurposeBand({ t }: { locale: Locale; t: Messages }) {
  const p = t.sec_02_purpose;
  const ref = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState<"static" | "armed" | "in">("static");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPhase("armed");
    const io = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) { setPhase("in"); io.disconnect(); }
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* "Il futuro" on the first line, "a misura di Natura" on the second. The
     canonical string stays whole in the messages; only the render breaks it. */
  const words = p.statement.split(" ");
  const lines = [words.slice(0, 2), words.slice(2)];
  const last = words.length - 1;
  let n = 0;

  return (
    <section ref={ref} id={sec(2, "purpose")} className={styles.root} data-phase={phase}>
      <Container>
        <div className={styles.inner}>
          <h2 id={hdg(2, "purpose")} className={styles.statement} aria-label={p.statement}>
            {lines.map((line, li) => (
              <span key={li} className={styles.line} aria-hidden="true">
                {line.map((w, wi) => {
                  const wordIndex = li === 0 ? wi : wi + 2;
                  /* A real space between words, so the heading's text
                     reads "Il futuro a misura di Natura" to a crawler and to
                     copy and paste, not "IlfuturoamisuradiNatura". The last
                     word of a line carries one too; a block line drops it. */
                  return (
                    <Fragment key={wi}>
                    {wi > 0 ? " " : null}
                    <span className={wordIndex === last ? `${styles.word} ${styles.accent}` : styles.word}>
                      {[...w].map((c, ci) => {
                        const k = n++;
                        return (
                          <span
                            key={ci}
                            className={styles.char}
                            style={{
                              ["--dx" as string]: `${((rand(k) - 0.5) * 1.6).toFixed(3)}em`,
                              ["--dy" as string]: `${((rand(k + 50) - 0.3) * 1.2).toFixed(3)}em`,
                              ["--r" as string]: `${((rand(k + 100) - 0.5) * 80).toFixed(2)}deg`,
                              ["--d" as string]: `${Math.round(k * 28 + rand(k + 150) * 260)}ms`,
                            }}
                          >
                            {c}
                          </span>
                        );
                      })}
                    </span>
                    {wi === line.length - 1 && li < lines.length - 1 ? " " : null}
                    </Fragment>
                  );
                })}
              </span>
            ))}
          </h2>
          <p className={styles.body}>
            {p.body.split(" ").map((w, i) => (
              <span key={i} className={styles.bodyWord} style={{ ["--d" as string]: `${900 + i * 22}ms` }}>
                {w}{" "}
              </span>
            ))}
          </p>
        </div>
      </Container>
    </section>
  );
}
