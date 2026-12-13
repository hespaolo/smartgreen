import { Container } from "@/design-system/primitives/Container";
import { Statement } from "@/design-system/atoms/Statement/Statement";
import { SerrePicker } from "@/sections/serre/SerrePicker";
import { getMessages } from "@/i18n/locales";
import { sec, hdg } from "@/lib/ids";
import type { Locale } from "@/i18n/routes";
import styles from "./SerreView.module.css";

/* One title, one line, the greenhouses to pick from. Each opens its own
   page, the 3D model full screen. */
export function SerreView({ locale }: { locale: Locale }) {
  const p = getMessages(locale).pages.serre;

  return (
    <section id={sec(90, "serre")} className={styles.page}>
      <Container>
        <Statement id={hdg(90, "serre")} as="h1" size="md" measure="18ch">
          {p.statement}
        </Statement>
        <p className={styles.lead}>{p.lead}</p>
        <SerrePicker locale={locale} copy={p} />
      </Container>
    </section>
  );
}
