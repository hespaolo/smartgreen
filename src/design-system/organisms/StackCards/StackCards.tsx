import styles from "./StackCards.module.css";

/* Cards that stack as the page scrolls.
 *
 * Built on `position: sticky` plus CSS scroll driven animations, so there is
 * NO JavaScript here at all and, more importantly, no scroll hijack: the page
 * scrolls exactly as it always did and the cards simply stop at the top in
 * turn. docs/principi.md §3 rules out taking the scroll over, and a pinned GSAP
 * timeline would have done precisely that.
 *
 * Progressive enhancement, in two layers:
 *   sticky alone works everywhere, and already gives the stack
 *   animation-timeline adds the recede, where the browser supports it
 *
 * The li is a normal flow spacer and carries the timeline; the sticky wrapper
 * sits inside it. That separation matters: a view() timeline read off the
 * sticky element itself measures where it is PAINTED, which is pinned, so the
 * progress never advances and the animation never runs.
 * Under prefers-reduced-motion the recede is dropped and the cards simply
 * stack, which is still comprehensible. */
export function StackCards({
  items, id,
}: {
  id?: string;
  items: { key: string; n: string; title: string; body: string }[];
}) {
  return (
    <ol id={id} className={styles.root}>
      {items.map((it, i) => (
        <li
          key={it.key}
          className={styles.item}
          style={{ ["--i" as string]: i, ["--total" as string]: items.length }}
        >
          <div className={styles.sticky}>
            <article className={styles.card}>
            <span aria-hidden="true" className={styles.n}>{it.n}</span>
            <div className={styles.text}>
              <h3 className={styles.title}>{it.title}</h3>
              <p className={styles.body}>{it.body}</p>
            </div>
            </article>
          </div>
        </li>
      ))}
    </ol>
  );
}
