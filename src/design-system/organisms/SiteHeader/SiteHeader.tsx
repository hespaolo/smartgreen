import Link from "next/link";
import { Container } from "@/design-system/primitives/Container";
import { LogoLockup } from "@/design-system/molecules/LogoLockup/LogoLockup";
import { NavList } from "@/design-system/molecules/NavList/NavList";
import { LocaleToggle } from "@/design-system/molecules/LocaleToggle/LocaleToggle";
import { MobileNav } from "@/design-system/organisms/MobileNav/MobileNav";
import { href, type Locale } from "@/i18n/routes";
import type { Messages } from "@/i18n/locales";
import { Arrow } from "@/design-system/atoms/Arrow/Arrow";
import { HeaderAutoHide } from "./HeaderAutoHide";
import styles from "./SiteHeader.module.css";

/* Sticky and always visible on desktop, by client request (October 2026;
   the first design brief had it static, docs/principi.md §3). The footer still repeats the full navigation.
   On phones it is sticky and hides itself on the way down, returning on the
   first move up (HeaderAutoHide).

   One line at desktop, 72px, inside the 80px cap. Zero dropdowns. */
export function SiteHeader({
  locale, t, brand = "green",
}: { locale: Locale; t: Messages; brand?: "green" | "greenspace" | "terra" }) {
  const unit = brand !== "green";
  const logoLabel = { green: t.a11y.logoGreen, greenspace: t.a11y.logoGreenspace, terra: t.a11y.logoTerra }[brand];
  /* Every route in the map, not a hand kept subset. */
  const labels = {
    home: t.meta.siteName,
    progetti: t.nav.progetti, storia: t.nav.storia,
    serre: t.nav.serre, serraTerra1: t.nav.serraTerra1, terra: t.nav.terra, spazio: t.nav.spazio, unisciti: t.nav.unisciti,
    contatti: t.nav.contatti, metodo: t.nav.metodo, brand: t.nav.brand,
  };
  return (
    <header id="sec-header" className={styles.root}>
      <HeaderAutoHide />
      <Container>
        <div className={styles.bar}>
          {/* The lockup, not a bare mark: on a Greenspace surface the unit
              name is the point, and the parent brand reads better with the
              wordmark set beside it than with a floating leaf. */}
          <Link href={href("home", locale)} className={styles.brand}>
            <LogoLockup
              unit={brand}
              size={30}
              tone={unit ? "paper" : "ink"}
              label={logoLabel}
            />
          </Link>

          <nav className={styles.nav} aria-label={t.nav.menu}>
            <NavList locale={locale} labels={labels} currentLabel={t.nav.current} />
          </nav>

          <div className={styles.end}>
            <Link href={href("unisciti", locale)} className={styles.action}>
              {t.nav.unisciti}
              <Arrow />
            </Link>
            <LocaleToggle locale={locale} label={t.footer.language} />
          </div>

          <MobileNav locale={locale} labels={labels} t={t} brand={brand} />
        </div>
      </Container>
    </header>
  );
}
