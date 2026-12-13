import { Container } from "@/design-system/primitives/Container";
import { EmptyState } from "@/design-system/molecules/EmptyState/EmptyState";
import styles from "./IndexTable.module.css";

/* A record, not a card wall. Year, name, one line, on a hairline per row and
   nothing else. Suits a page whose job is "here is everything we built". */
export function IndexTable<T>({
  id, heading, headingId, rows, empty, render,
}: {
  id: `sec-${string}`;
  heading: string;
  headingId?: string;
  rows: T[];
  empty: string;
  render: (row: T) => { key: string; year: string; title: string; note?: string };
}) {
  return (
    <section id={id} className={styles.root}>
      <Container>
        <h2 id={headingId} className={styles.heading}>{heading}</h2>
        {rows.length === 0 ? (
          <EmptyState>{empty}</EmptyState>
        ) : (
          <ol className={styles.list}>
            {rows.map((r) => {
              const c = render(r);
              return (
                <li key={c.key} className={styles.row}>
                  <span className={styles.year}>{c.year}</span>
                  <span className={styles.title}>{c.title}</span>
                  {c.note ? <span className={styles.note}>{c.note}</span> : null}
                </li>
              );
            })}
          </ol>
        )}
      </Container>
    </section>
  );
}
