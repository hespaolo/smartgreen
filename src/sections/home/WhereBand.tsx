import { Container } from "@/design-system/primitives/Container";
import { Photo } from "@/design-system/atoms/Photo/Photo";
import { SmartLink } from "@/design-system/atoms/SmartLink/SmartLink";
import { sec, hdg, btn } from "@/lib/ids";
import type { Locale } from "@/i18n/routes";
import type { Messages } from "@/i18n/locales";
import styles from "./WhereBand.module.css";

/* Band 9. The open invitation with a time on it, which the research found is
   the one genuinely distinctive thing about a student team page. The register
   is the brand's, not MRover's: declarative, first person plural, no
   exclamation mark and no second-person address. */
export function WhereBand({ locale, t }: { locale: Locale; t: Messages }) {
  return (
    <section id={sec(9, "where")} className={styles.root}>
      <Container>
        <div className={styles.grid}>
          <div className={styles.text}>
            <h2 id={hdg(9, "where")} className={styles.heading}>{t.sec_09_where.heading}</h2>
            <p className={styles.body}>{t.sec_09_where.body}</p>
            <SmartLink id={btn(9, "contatti")} routeId="contatti" locale={locale} withArrow>
              {t.sec_09_where.cta}
            </SmartLink>
          </div>
          <div className={styles.media}>
            <Photo id="img-09-where" alt={t.sec_09_where.imageAlt} sizes="(max-width: 899px) 100vw, 50vw" />
          </div>
        </div>
      </Container>
    </section>
  );
}
