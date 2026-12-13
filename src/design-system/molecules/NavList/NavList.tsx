"use client";
import { usePathname } from "next/navigation";
import { href, navItems, type Locale, type RouteId } from "@/i18n/routes";
import { nav as navId } from "@/lib/ids";
import Link from "next/link";
import styles from "./NavList.module.css";

/* Marking the current location is not optional. NN/g calls failing to do it
   the single most common navigation mistake. */
export function NavList({
  locale, labels, currentLabel, onNavigate, variant = "header",
}: {
  locale: Locale;
  /* Keyed by RouteId and required for every nav route, so adding a route to
     the map without giving it a label is a type error rather than a blank
     item in the header. */
  labels: Record<RouteId, string>;
  currentLabel: string;
  onNavigate?: () => void;
  variant?: "header" | "footer" | "drawer";
}) {
  const pathname = usePathname();
  return (
    <ul className={`${styles.root} ${styles[variant]}`}>
      {navItems.map((id) => {
        const target = href(id, locale);
        /* A greenhouse page sits under /serre: Serre stays marked there. */
        const current = pathname === target || pathname.startsWith(`${target}/`);
        return (
          <li key={id}>
            <Link
              /* The footer repeats the header's list: its own ids, so none is duplicated. */
              id={navId(variant === "footer" ? `footer-${id}` : id)}
              href={target}
              onClick={onNavigate}
              aria-current={current ? "page" : undefined}
              className={styles.link}
            >
              {labels[id]}
              {current ? <span className="sg-visually-hidden"> ({currentLabel})</span> : null}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
