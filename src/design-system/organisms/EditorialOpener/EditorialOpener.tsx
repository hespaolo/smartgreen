import { Container } from "@/design-system/primitives/Container";
import { Statement } from "@/design-system/atoms/Statement/Statement";
import styles from "./EditorialOpener.module.css";

/* A type first page opening: no photograph, the statement carries the page.
   The lead sits in the opposite column rather than under the headline, so the
   first screen is a composition and not a stack. */
export function EditorialOpener({
  id, statement, lead, aside, ground = "paper",
}: {
  id: `sec-${string}`;
  statement: string;
  lead: string;
  aside?: React.ReactNode;
  ground?: "paper" | "quiet";
}) {
  return (
    <section id={id} className={`${styles.root} ${styles[ground]}`}>
      <Container>
        <div className={styles.grid}>
          <Statement id={id.replace("sec-", "hdg-")} as="h1" size="lg" measure="16ch">
            {statement}
          </Statement>
          <div className={styles.side}>
            <p className={styles.lead}>{lead}</p>
            {aside}
          </div>
        </div>
      </Container>
    </section>
  );
}
