import styles from "./Hairline.module.css";
export function Hairline({ tone = "quiet" }: { tone?: "quiet" | "strong" }) {
  return <hr className={`${styles.root} ${styles[tone]}`} />;
}
