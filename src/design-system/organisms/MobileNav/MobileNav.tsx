"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LocaleToggle } from "@/design-system/molecules/LocaleToggle/LocaleToggle";
import { LogoLockup } from "@/design-system/molecules/LogoLockup/LogoLockup";
import { Arrow } from "@/design-system/atoms/Arrow/Arrow";
import { href, navItems, routeIdFromPath, type Locale, type RouteId } from "@/i18n/routes";
import type { Messages } from "@/i18n/locales";
import styles from "./MobileNav.module.css";

const SHOWN = styles.shown as string;
const LOCKED = styles.locked as string;

/* The phone menu, in the page's own language: a rounded ink panel that rises
   from the bottom of the screen, the same object as the footer and the hero.
 *
   Built on the native <dialog>. showModal() gives the focus trap, Escape to
   close and an inert page behind it for free, so there is no hand-rolled
   trap to get subtly wrong. The sheet moves with one transform transition;
   under reduced motion it simply appears. */
export function MobileNav({
  locale, labels, t, brand = "green",
}: { locale: Locale; labels: Record<RouteId, string>; t: Messages; brand?: "green" | "greenspace" | "terra" }) {
  /* The sheet carries the lockup of the surface it opens on, so the Logo
     guard is satisfied and the unit pages keep their mark in the menu. */
  const logoLabel = { green: t.a11y.logoGreen, greenspace: t.a11y.logoGreenspace, terra: t.a11y.logoTerra }[brand];
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const current = routeIdFromPath(pathname);

  const close = useCallback(() => {
    const d = ref.current;
    if (!d || !d.open) return;
    d.classList.remove(SHOWN);
    const done = () => { d.close(); setOpen(false); };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) done();
    else d.addEventListener("transitionend", done, { once: true });
  }, []);

  const show = useCallback(() => {
    const d = ref.current;
    if (!d || d.open) return;
    d.showModal();
    /* showModal moves focus to the first control, the close button, and iOS
       draws its ring there as if it were selected. Focus the sheet itself
       instead: keyboard users tab into the list from the top, and nothing
       looks pressed. */
    d.querySelector<HTMLElement>("[data-sheet-focus]")?.focus({ preventScroll: true });
    /* Two frames, so the transition has a start state to leave from. */
    requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add(SHOWN)));
    setOpen(true);
  }, []);

  /* Escape fires cancel; route it through close so the exit animates too. */
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onCancel = (e: Event) => { e.preventDefault(); close(); };
    d.addEventListener("cancel", onCancel);
    return () => d.removeEventListener("cancel", onCancel);
  }, [close]);

  /* Scroll lock while the sheet is up, and always released on unmount. */
  useEffect(() => {
    document.documentElement.classList.toggle(LOCKED, open);
    return () => document.documentElement.classList.remove(LOCKED);
  }, [open]);

  /* A navigation closes it. */
  useEffect(() => { close(); }, [pathname, close]);

  return (
    <div className={`mobile-nav ${styles.root}`}>
      <button
        type="button"
        className={styles.toggle}
        onClick={open ? close : show}
        aria-expanded={open}
        aria-controls="nav-mobile-sheet"
        id="nav-mobile-toggle"
      >
        <span>{open ? t.nav.close : t.nav.menu}</span>
        <span aria-hidden="true" className={styles.burger} data-open={open || undefined}>
          <i /><i />
        </span>
      </button>

      <dialog
        ref={ref}
        id="nav-mobile-sheet"
        className={styles.sheet}
        aria-label={t.nav.menu}
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      >
        <div className={styles.inner} tabIndex={-1} data-sheet-focus>
          <div className={styles.head}>
            <LogoLockup unit={brand} size={28} tone="paper" label={logoLabel} />
            <button type="button" className={styles.close} onClick={close} aria-label={t.nav.close}>
              <span aria-hidden="true" className={styles.burger} data-open>
                <i /><i />
              </span>
            </button>
          </div>

          <nav aria-label={t.nav.menu}>
            <ul className={styles.list}>
              {navItems.map((id, i) => (
                <li key={id} style={{ ["--i" as string]: i }}>
                  <Link
                    href={href(id, locale)}
                    id={`nav-mobile-${id}`}
                    className={styles.item}
                    aria-current={current === id ? "page" : undefined}
                    onClick={close}
                  >
                    {labels[id]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.foot}>
            <div className={styles.ctas}>
              <Link href={`${href("unisciti", locale)}?t=team#modulo`} className={`${styles.cta} ${styles.ctaPrimary}`} onClick={close}>
                <span>{t.cta.joinTeam}</span><Arrow />
              </Link>
              <Link href={`${href("unisciti", locale)}?t=progetto#modulo`} className={`${styles.cta} ${styles.ctaGhost}`} onClick={close}>
                <span>{t.cta.quote}</span><Arrow />
              </Link>
            </div>
            <div className={styles.lang}>
              <LocaleToggle locale={locale} label={t.footer.language} />
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}
