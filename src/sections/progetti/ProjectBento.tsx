"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Photo } from "@/design-system/atoms/Photo/Photo";
import { Arrow } from "@/design-system/atoms/Arrow/Arrow";
import { PROJECTS, type Project } from "@/content/projects";
import { href, type Locale } from "@/i18n/routes";
import type { Messages } from "@/i18n/locales";
import styles from "./ProjectBento.module.css";

/* /progetti as a bento: every project on one screen, each tile a button that
   opens its detail in a native <dialog>. The tile sizes come from the data,
   so the grid is composed, not uniform. The detail carries a small gallery,
   the description and a link to the page the project lives on. */
export function ProjectBento({ locale, t }: { locale: Locale; t: Messages }) {
  const p = t.pages.progetti;
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Project | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);

  const show = useCallback((pr: Project, el: HTMLButtonElement) => {
    opener.current = el;
    setOpen(pr);
  }, []);
  const close = useCallback(() => dialog.current?.close(), []);

  useEffect(() => {
    const d = dialog.current;
    if (open && d && !d.open) {
      d.showModal();
      d.querySelector<HTMLElement>("[data-detail-focus]")?.focus({ preventScroll: true });
    }
  }, [open]);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const onClose = () => { setOpen(null); opener.current?.focus({ preventScroll: true }); };
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  const unitLabel = { green: "SmartGreen", terra: "SmartGreen Terra", space: "SmartGreen Space" } as const;

  return (
    <>
      <ul className={styles.grid}>
        {PROJECTS.map((pr, i) => (
          <li key={pr.slug} className={`${styles.cell} ${styles[pr.tile]}`} data-unit={pr.unit}>
            <button
              type="button"
              id={`itm-45-progetti-${pr.slug}`}
              className={styles.tile}
              onClick={(e) => show(pr, e.currentTarget)}
              aria-haspopup="dialog"
            >
              <span className={styles.media}>
                <Photo
                  id={pr.images[0]!.id}
                  alt=""
                  sizes={pr.tile === "feature" || pr.tile === "wide" ? "(max-width: 899px) 100vw, 50vw" : "(max-width: 899px) 100vw, 25vw"}
                  priority={i === 0}
                />
              </span>
              <span className={styles.shade} aria-hidden="true" />
              <span className={styles.meta}>
                <span className={styles.unit}>{unitLabel[pr.unit]}</span>
                <span className={styles.title}>{pr.title[locale]}</span>
                <span className={styles.summary}>{pr.summary[locale]}</span>
              </span>
              <span className={styles.open} aria-hidden="true"><Arrow /></span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className={styles.detail}
        aria-labelledby="hdg-45-detail"
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      >
        {open ? (
          <div className={styles.detailInner} tabIndex={-1} data-detail-focus data-unit={open.unit}>
            <button type="button" className={styles.close} onClick={close} aria-label={p.close}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            </button>
            <Gallery images={open.images} alt={open.title[locale]} illustrative={p.illustrative} photoLabel={p.photo} />
            <div className={styles.detailText}>
              <span className={styles.unitDark}>{unitLabel[open.unit]}</span>
              <h2 id="hdg-45-detail" className={styles.detailTitle}>{open.title[locale]}</h2>
              <p className={styles.detailBody}>{open.body[locale]}</p>
              <Link href={href(open.link, locale)} className={styles.detailLink} onClick={close}>
                <span>{p.goTo.replace("{page}", t.nav[open.link as keyof typeof t.nav] ?? "")}</span>
                <Arrow />
              </Link>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}

/* The detail gallery: a snapping strip, with a dot per photograph when there
   is more than one. The dots scroll the strip and follow it. */
function Gallery({ images, alt, illustrative, photoLabel }: {
  images: Project["images"]; alt: string; illustrative: string; photoLabel: string;
}) {
  const strip = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const onScroll = () => {
    const el = strip.current;
    if (el) setAt(Math.round(el.scrollLeft / el.clientWidth));
  };
  const go = (k: number) => {
    const el = strip.current;
    if (el) el.scrollTo({ left: k * el.clientWidth, behavior: "smooth" });
  };
  return (
    <div className={styles.media7}>
      <div ref={strip} className={styles.gallery} onScroll={onScroll}>
        {images.map((im) => (
          <figure key={im.id} className={styles.shot}>
            <Photo id={im.id} alt={alt} sizes="(max-width: 899px) 90vw, 36rem" />
            {im.illustrative ? <figcaption className={styles.illustrative}>{illustrative}</figcaption> : null}
          </figure>
        ))}
      </div>
      {images.length > 1 ? (
        <div className={styles.dots}>
          {images.map((im, k) => (
            <button
              key={im.id} type="button" className={styles.dot}
              aria-label={photoLabel.replace("{n}", String(k + 1)).replace("{total}", String(images.length))}
              aria-current={k === at ? "true" : undefined}
              onClick={() => go(k)}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
