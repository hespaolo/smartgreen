import { Arrow } from "@/design-system/atoms/Arrow/Arrow";
import styles from "./SplitOpener.module.css";

/* Two peers, side by side from the first pixel, each on its own ground. Used
   where a page genuinely has two audiences and neither one comes first. */
export function SplitOpener({
  id, left, right,
}: {
  id: `sec-${string}`;
  left: { href: string; eyebrow: string; title: string; body: string; cta: string };
  right: { href: string; eyebrow: string; title: string; body: string; cta: string };
}) {
  return (
    <section id={id} className={styles.root}>
      {[left, right].map((side, i) => (
        <a key={side.href} href={side.href} className={`${styles.half} ${i === 1 ? styles.second : ""}`}>
          <span className="sg-eyebrow">{side.eyebrow}</span>
          <h2 className={styles.title}>{side.title}</h2>
          <p className={styles.body}>{side.body}</p>
          <span className={styles.cta}><span>{side.cta}</span><Arrow /></span>
        </a>
      ))}
    </section>
  );
}
