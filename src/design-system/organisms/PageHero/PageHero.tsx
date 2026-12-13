import { Container } from "@/design-system/primitives/Container";
import { Photo } from "@/design-system/atoms/Photo/Photo";
import { Scrim } from "@/design-system/atoms/Scrim/Scrim";
import { Statement } from "@/design-system/atoms/Statement/Statement";
import { MEDIA, type MediaId } from "@/media/manifest.generated";
import styles from "./PageHero.module.css";

/* The inner-page hero. Same composition as the homepage: statement bottom
   left over a bottom-up scrim, no eyebrow, no CTA. Shorter, because on an
   inner page the content below it is the point. */
export function PageHero({
  id, imageId, alt, statement, lead,
}: {
  id: `sec-${string}`;
  imageId: MediaId;
  alt: string;
  statement: string;
  lead?: string;
}) {
  const scrim = MEDIA[imageId]?.scrimOpacity ?? 0.5;
  return (
    <>
      <section id={id} className={styles.root}>
        <div className={styles.media}>
          <Photo id={imageId} alt={alt} sizes="100vw" priority />
          <Scrim opacity={scrim} />
        </div>
        <Container>
          <Statement id={id.replace("sec-", "hdg-")} as="h1" size="md" tone="paper" onPhoto measure="20ch">
            {statement}
          </Statement>
        </Container>
      </section>
      {lead ? (
        <div className={styles.leadBand}>
          <Container>
            <p className={styles.lead}>{lead}</p>
          </Container>
        </div>
      ) : null}
    </>
  );
}
