import { EditorialOpener } from "@/design-system/organisms/EditorialOpener/EditorialOpener";
import { Container } from "@/design-system/primitives/Container";
import { ProjectBento } from "@/sections/progetti/ProjectBento";
import { getMessages } from "@/i18n/locales";
import { sec } from "@/lib/ids";
import type { Locale } from "@/i18n/routes";
import styles from "./ProgettiView.module.css";

/* /progetti: the opener, then every project at once as a bento. Each tile
   opens its detail in place. The step by step method lives on the homepage
   and on /metodo, so it is not repeated here. */
export function ProgettiView({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const p = t.pages.progetti;
  return (
    <>
      <EditorialOpener id={sec(40, "progetti")} statement={p.statement} lead={p.lead} />
      <section id={sec(45, "progetti-bento")} className={styles.bento} aria-label={p.bentoLabel}>
        <Container>
          <ProjectBento locale={locale} t={t} />
        </Container>
      </section>
    </>
  );
}
