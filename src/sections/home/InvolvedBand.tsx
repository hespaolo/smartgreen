import { Band } from "@/design-system/organisms/Band/Band";
import { SmartLink } from "@/design-system/atoms/SmartLink/SmartLink";
import { sec, hdg, btn } from "@/lib/ids";
import type { Locale } from "@/i18n/routes";
import type { Messages } from "@/i18n/locales";
import styles from "./InvolvedBand.module.css";

/* Band 10. One apricot panel, the same clay-050 as the application panel on
   /unisciti, holding the heading and the two ways in. A quote is the primary
   action, filled in ink; joining the team is the secondary, outlined. */
export function InvolvedBand({ locale, t }: { locale: Locale; t: Messages }) {
  return (
    <Band id={sec(10, "involved")} ground="paper" locale={locale}>
      <div id="div-10-involved-panel" className={styles.panel}>
        <h2 id={hdg(10, "involved")} className={styles.heading}>{t.sec_10_involved.heading}</h2>
        <div className={styles.ctas}>
          <SmartLink id={btn(10, "partner")} routeId="unisciti" query="t=progetto" hash="modulo" locale={locale} variant="primary" withArrow className={styles.primary}>
            {t.cta.quote}
          </SmartLink>
          <SmartLink id={btn(10, "team")} routeId="unisciti" query="t=team" hash="modulo" locale={locale} variant="secondary" withArrow className={styles.secondary}>
            {t.cta.joinTeam}
          </SmartLink>
        </div>
      </div>
    </Band>
  );
}
