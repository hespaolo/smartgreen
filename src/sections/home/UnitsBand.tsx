import { Container } from "@/design-system/primitives/Container";
import { TerraBand } from "./TerraBand";
import { GreenspaceBand } from "./GreenspaceBand";
import { sec } from "@/lib/ids";
import type { Locale } from "@/i18n/routes";
import type { Messages } from "@/i18n/locales";
import styles from "./UnitsBand.module.css";

/* Band 14: the two units as a pair of doors, side by side, each a rounded
   panel in its own brand scope set into the page ground. Replaces two
   full-width bands stacked with hard edges. */
export function UnitsBand({ locale, t }: { locale: Locale; t: Messages }) {
  return (
    <section id={sec(14, "units")} className={styles.root}>
      <Container>
        <div className={styles.pair}>
          <TerraBand locale={locale} t={t} />
          <GreenspaceBand locale={locale} t={t} />
        </div>
      </Container>
    </section>
  );
}
