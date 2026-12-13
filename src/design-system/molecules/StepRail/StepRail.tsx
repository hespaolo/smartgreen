import styles from "./StepRail.module.css";

/* The numbered method rail. docs/principi.md §10 lists this as one of two
   components that had to be built. Oversized outline numerals and a hairline
   above each step, which suits a brand with no icon set and no illustration
   style. The numeral is decorative; the label carries the meaning. */
export function StepRail({
  steps, idPrefix, compact = false,
}: {
  steps: { key: string; label: string; body: string }[];
  idPrefix: string;
  /* Labels only. The homepage uses this; /progetti keeps the full text. */
  compact?: boolean;
}) {
  return (
    <ol className={styles.root}>
      {steps.map((s, i) => (
        <li key={s.key} id={`${idPrefix}-${s.key}`} className={styles.step}>
          <span aria-hidden="true" className={styles.numeral}>
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className={styles.text}>
            <h3 className={styles.label}>{s.label}</h3>
            {compact ? null : <p className={styles.body}>{s.body}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
