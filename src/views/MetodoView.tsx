import { TextBand } from "@/design-system/organisms/TextBand/TextBand";
import { Container } from "@/design-system/primitives/Container";
import { Statement } from "@/design-system/atoms/Statement/Statement";
import { Photo } from "@/design-system/atoms/Photo/Photo";
import { getMessages } from "@/i18n/locales";
import { sec, hdg } from "@/lib/ids";
import type { Locale } from "@/i18n/routes";
import styles from "./MetodoView.module.css";

/* The claims substantiation page.
 *
 * It is NOT the compliance mechanism: docs/principi.md §6 requires a claim's
 * specification on the same medium as the claim, not behind a link. This page
 * is the additional detail, and the place where a figure we are not yet
 * willing to publish is explained rather than quietly dropped. */
export function MetodoView({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const p = t.pages.metodo;
  return (
    <>
      <section id={sec(30, "metodo-hero")} className={styles.hero}>
        <Container>
          <Statement as="h1" size="md" measure="20ch">{p.statement}</Statement>
          <p className={styles.lead}>{p.lead}</p>
        </Container>
      </section>

      <section id={sec(31, "metodo-media")} className={styles.media}>
        <Photo id="img-met-01" alt={p.imageAlt} sizes="100vw" />
      </section>

      {/* The anchor sec-05-proof links to. */}
      <TextBand id={sec(32, "acqua")} heading={p.waterHeading} headingId="acqua" ground="paper">
        <p>{p.waterBody}</p>
      </TextBand>

      <TextBand id={sec(33, "pending")} heading={p.pendingHeading} headingId={hdg(33, "pending")} ground="quiet">
        <p>{p.pendingBody}</p>
        <p className={styles.updated}>
          <span className="sg-eyebrow">{p.updatedLabel}</span> {p.updated}
        </p>
      </TextBand>
    </>
  );
}
