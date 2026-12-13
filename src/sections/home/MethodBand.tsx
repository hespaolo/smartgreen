import { Band } from "@/design-system/organisms/Band/Band";
import { ProcessSteps, type ProcessStep } from "./ProcessSteps";
import { sec, hdg, btn } from "@/lib/ids";
import type { Locale } from "@/i18n/routes";
import type { Messages } from "@/i18n/locales";
import styles from "./MethodBand.module.css";

/* Band 4, "Il nostro processo". One title, four steps, one photograph per
   step. The interaction lives in ProcessSteps. */
export function MethodBand({ locale, t }: { locale: Locale; t: Messages }) {
  const s = t.sec_04_method.steps;
  const steps: ProcessStep[] = [
    { key: "s1", ...s.s1, image: "img-04-step-1-germinazione" },
    { key: "s2", ...s.s2, image: "img-04-step-2-trapianto" },
    { key: "s3", ...s.s3, image: "img-04-step-3-ciclo" },
    { key: "s4", ...s.s4, image: "img-04-step-4-raccolta" },
  ];
  return (
    <Band
      id={sec(4, "method")}
      ground="paper"
      locale={locale}
      className={styles.root}
      heading={<h2 id={hdg(4, "method")} className={styles.heading}>{t.sec_04_method.heading}</h2>}
      cta={{ routeId: "metodo", label: t.sec_04_method.ctaMethod, id: btn(4, "metodo") }}
    >
      <ProcessSteps steps={steps} idPrefix="itm-04-method" />
    </Band>
  );
}
