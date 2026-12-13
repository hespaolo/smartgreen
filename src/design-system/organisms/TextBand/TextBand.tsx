import { Container } from "@/design-system/primitives/Container";
import styles from "./TextBand.module.css";

/* Heading and body stacked vertically, never a big headline on the left with
   a small explainer floating in the right column. One focused message. */
export function TextBand({
  id, heading, headingId, children, ground = "paper",
}: {
  id: `sec-${string}`;
  heading: string;
  headingId?: string;
  children: React.ReactNode;
  ground?: "paper" | "quiet";
}) {
  return (
    <section id={id} className={`${styles.root} ${styles[ground]}`}>
      <Container>
        <h2 id={headingId} className={styles.heading}>{heading}</h2>
        <div className={styles.body}>{children}</div>
      </Container>
    </section>
  );
}
