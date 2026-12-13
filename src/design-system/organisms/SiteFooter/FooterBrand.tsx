"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoLockup } from "@/design-system/molecules/LogoLockup/LogoLockup";
import { href, type Locale } from "@/i18n/routes";
import { smoothScrollTo } from "@/lib/smoothScroll";
import styles from "./SiteFooter.module.css";

/* The lockup at the foot of the page goes home. Pressed while already on the
   home page it climbs back to the top instead, which is the one thing a
   visitor at the bottom of a long page actually wants. */
export function FooterBrand({
  locale, brand, label,
}: { locale: Locale; brand: "green" | "greenspace" | "terra"; label: string }) {
  const home = href("home", locale);
  const pathname = usePathname();
  const atHome = pathname === home || pathname === `${home}/`;
  return (
    <Link
      id="lnk-footer-home"
      href={home}
      className={styles.brandLink}
      onClick={(e) => {
        if (!atHome) return;
        e.preventDefault();
        smoothScrollTo(0);
      }}
    >
      <LogoLockup unit={brand} size={34} tone="paper" label={label} />
    </Link>
  );
}
