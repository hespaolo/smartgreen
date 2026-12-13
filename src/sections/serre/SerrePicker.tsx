"use client";
import { useEffect } from "react";
import Link from "next/link";
import { Photo } from "@/design-system/atoms/Photo/Photo";
import { SERRE } from "@/content/serre";
import { href, type Locale } from "@/i18n/routes";
import type { Messages } from "@/i18n/locales";
import { btn } from "@/lib/ids";
import { preloadEngine } from "./Modulo3D";
import styles from "./SerrePicker.module.css";

type Copy = Messages["pages"]["serre"];

/* The greenhouses to pick from. Each card opens the greenhouse's own page,
   its 3D model full screen. The engine chunk starts downloading when this
   page goes idle, or on hover, so the next page rarely waits on it. */
export function SerrePicker({ locale, copy }: { locale: Locale; copy: Copy }) {
  useEffect(() => {
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(() => void preloadEngine());
    else setTimeout(() => void preloadEngine(), 1500);
  }, []);

  return (
    <ul id="lst-90-serre" className={styles.list} aria-label={copy.pickLabel}>
      {SERRE.map((s) => (
        <li key={s.id}>
          <Link
            id={btn(90, `serra-${s.id}`)}
            href={href(s.route, locale)}
            className={styles.card}
            onPointerEnter={() => void preloadEngine()}
            onFocus={() => void preloadEngine()}
          >
            <Photo id={s.photo} alt="" sizes="(max-width: 767px) 100vw, 360px" className={styles.photo} />
            <span className={styles.name}>{copy.greenhouses[s.id]}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
