import Link from "next/link";
import { Container } from "@/design-system/primitives/Container";
import { FooterBrand } from "./FooterBrand";
import { NavList } from "@/design-system/molecules/NavList/NavList";
import { LocaleToggle } from "@/design-system/molecules/LocaleToggle/LocaleToggle";
import { href, type Locale } from "@/i18n/routes";
import type { Messages } from "@/i18n/locales";
import styles from "./SiteFooter.module.css";

/* The footer repeats the full navigation. That is the documented mitigation
   for a static, non-sticky header on long pages, and it is what Gotham Greens
   and Stripe do. docs/principi.md §11. */
export function SiteFooter({
  locale, t, brand = "green",
}: { locale: Locale; t: Messages; brand?: "green" | "greenspace" | "terra" }) {
  const logoLabel = { green: t.a11y.logoGreen, greenspace: t.a11y.logoGreenspace, terra: t.a11y.logoTerra }[brand];
  /* Every route in the map, not a hand kept subset. */
  const labels = {
    home: t.meta.siteName,
    progetti: t.nav.progetti, storia: t.nav.storia,
    serre: t.nav.serre, serraTerra1: t.nav.serraTerra1, terra: t.nav.terra, spazio: t.nav.spazio, unisciti: t.nav.unisciti,
    contatti: t.nav.contatti, metodo: t.nav.metodo, brand: t.nav.brand,
  };
  return (
    <footer id="sec-footer" className={styles.root}>
      <Container>
        <div className={styles.top}>
          <div className={styles.brand}>
            <FooterBrand locale={locale} brand={brand} label={logoLabel} />
            <p className={styles.affiliation}>{t.footer.affiliation}</p>
          </div>

          <div className={styles.cols}>
          <nav className={styles.col} aria-label={t.footer.navHeading}>
            <h2 className={`sg-eyebrow ${styles.colHead}`}>{t.footer.navHeading}</h2>
            <NavList locale={locale} labels={labels} currentLabel={t.nav.current} variant="footer" />
          </nav>

          {/* One group, no repeats: the nav destinations live in the column
              above, so this one carries what the navbar deliberately leaves
              out: the two ways in, contact, and the method. The people to
              write to live on /contatti, not here. */}
          <div className={styles.col}>
            <h2 className={`sg-eyebrow ${styles.colHead}`}>{t.footer.legalHeading}</h2>
            <ul className={styles.links}>
              <li><Link href={href("unisciti", locale)}>{t.nav.unisciti}</Link></li>
              <li><Link href={href("contatti", locale)}>{t.nav.contatti}</Link></li>
              <li><Link href={href("metodo", locale)}>{t.nav.metodo}</Link></li>
              <li><Link href={href("brand", locale)}>{t.nav.brand}</Link></li>
            </ul>
          </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.fine}>&copy; {new Date().getFullYear()} {t.footer.rights}</p>
          {/* Disclosure: most photographs are the team's own, some images and
              the opening video are generated, and the directive puts imagery
              in scope. Stated plainly, once. */}
          <p className={styles.fine}>{t.footer.imagery}</p>
          <LocaleToggle locale={locale} label={t.footer.language} />
        </div>
      </Container>
    </footer>
  );
}
