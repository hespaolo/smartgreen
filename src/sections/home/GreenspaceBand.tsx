import { BrandScope } from "@/design-system/primitives/BrandScope";
import { Photo } from "@/design-system/atoms/Photo/Photo";
import { Scrim } from "@/design-system/atoms/Scrim/Scrim";
import { LogoLockup } from "@/design-system/molecules/LogoLockup/LogoLockup";
import { Statement } from "@/design-system/atoms/Statement/Statement";
import { SmartLink } from "@/design-system/atoms/SmartLink/SmartLink";
import { MEDIA } from "@/media/manifest.generated";
import { sec, hdg, btn } from "@/lib/ids";
import type { Locale } from "@/i18n/routes";
import type { Messages } from "@/i18n/locales";
import styles from "./GreenspaceBand.module.css";

/* Band 8. The door to the sub-brand, and the only place the pointy mark
   appears on this page. Rendered as one of the two panels in UnitsBand.
 *
 * The brand book's Greenspace lockup (p.11) is warm brown with a sand accent.
 * The scope flips every semantic alias inside the panel, and the panel's
 * rounded edge is the boundary: the two logo variants never share a surface. */
export function GreenspaceBand({ locale, t }: { locale: Locale; t: Messages }) {
  const scrim = MEDIA["img-08-greenspace"]?.scrimOpacity ?? 0.5;
  return (
    <BrandScope>
      <section id={sec(8, "greenspace")} className={styles.root}>
        <div className={styles.media}>
          <Photo id="img-08-greenspace" alt={t.sec_08_greenspace.imageAlt} sizes="100vw" />
          <Scrim opacity={scrim} />
        </div>
          <div className={styles.grid}>
            <div className={styles.lead}>
              <LogoLockup unit="greenspace" size={48} tone="paper" label={t.a11y.logoGreenspace} />
              <Statement id={hdg(8, "greenspace")} as="h2" size="md" tone="paper" onPhoto>
                {t.sec_08_greenspace.statement}
              </Statement>
            </div>
            <div className={styles.side}>
              <p className={styles.body}>{t.sec_08_greenspace.body}</p>
              <SmartLink id={btn(8, "spazio")} routeId="spazio" locale={locale} variant="primary" withArrow>
                {t.sec_08_greenspace.cta}
              </SmartLink>
            </div>
          </div>
      </section>
    </BrandScope>
  );
}
