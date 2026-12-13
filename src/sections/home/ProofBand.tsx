import { Band } from "@/design-system/organisms/Band/Band";
import { sec, hdg } from "@/lib/ids";
import type { Locale } from "@/i18n/routes";
import type { Messages } from "@/i18n/locales";
import styles from "./ProofBand.module.css";

/* Band 5.
 *
 * This band originally carried the brand book's only figure: "riduce il
 * consumo di acqua del 90%". That is a COMPARATIVE environmental claim and
 * its baseline is unknown, so under the Empowering Consumers Directive it
 * cannot ship as written. The figure lives in src/content/claims.ts with
 * status "pending-baseline" and scripts/check/claims.mjs fails the build if a
 * shipped route imports it.
 *
 * What ships instead is a non-comparative statement of fact about the method,
 * which is not a comparative claim and needs no baseline. Swap it back the day
 * the team answers "compared to what". See docs/decisions.md ADR-003. */
export function ProofBand({ locale, t }: { locale: Locale; t: Messages }) {
  return (
    <Band
      id={sec(5, "proof")}
      ground="paper"
      locale={locale}
      className={styles.root}
      heading={<h2 id={hdg(5, "proof")} className={styles.heading}>{t.sec_05_proof.heading}</h2>}
      cta={{ routeId: "metodo", label: t.sec_05_proof.cta, id: "btn-05-metodo", hash: "acqua" }}
    >
      <div className={styles.side}>
        <p className={styles.body}>{t.sec_05_proof.body}</p>
        <p className={styles.note}>{t.sec_05_proof.note}</p>
      </div>
    </Band>
  );
}
