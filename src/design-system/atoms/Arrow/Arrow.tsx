import styles from "./Arrow.module.css";

/* The site's one arrow. A long hairline shaft with an open, round capped
   head, drawn in currentColor so it takes the colour of whatever link it sits
   in. Replaces the U+2192 glyph, which every font draws differently and which
   sat on its own baseline, apart from the underline. */
export function Arrow({ direction = "right", className }: { direction?: "right" | "left"; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 22 12"
      className={[styles.root, direction === "left" ? styles.left : null, className].filter(Boolean).join(" ")}
    >
      <path className={styles.shaft} d="M1 6H20" />
      <path className={styles.head} d="M15.5 1.5L20.25 6L15.5 10.5" />
    </svg>
  );
}
