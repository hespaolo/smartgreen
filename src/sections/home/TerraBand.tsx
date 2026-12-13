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
import styles from "./TerraBand.module.css";

/* Band 13. The door to Smart Green Terra, the left panel of the pair in
   UnitsBand, beside Greenspace. Same composition as band 8.
 *
 * No eyebrow over the photo: no frame from the lab is dark enough to carry a
 * 12px eyebrow at 4.5:1, and the lockup already names the unit. */
export function TerraBand({ locale, t }: { locale: Locale; t: Messages }) {
  const scrim = MEDIA["img-13-terra"]?.scrimOpacity ?? 0.5;
  return (
    <BrandScope brand="terra">
      <section id={sec(13, "terra")} className={styles.root}>
        <div className={styles.media}>
          <Photo id="img-13-terra" alt={t.sec_13_terra.imageAlt} sizes="100vw" />
          <Scrim opacity={scrim} />
        </div>
          <div className={styles.grid}>
            <div className={styles.lead}>
              <LogoLockup unit="terra" size={48} tone="paper" label={t.a11y.logoTerra} />
              <Statement id={hdg(13, "terra")} as="h2" size="md" tone="paper" onPhoto>
                {t.sec_13_terra.statement}
              </Statement>
            </div>
            <div className={styles.side}>
              <p className={styles.body}>{t.sec_13_terra.body}</p>
              <SmartLink id={btn(13, "terra")} routeId="terra" locale={locale} variant="primary" withArrow>
                {t.sec_13_terra.cta}
              </SmartLink>
            </div>
          </div>
      </section>
    </BrandScope>
  );
}
