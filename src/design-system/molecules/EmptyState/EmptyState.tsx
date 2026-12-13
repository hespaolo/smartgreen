import { SHOW_PLACEHOLDERS } from "@/lib/placeholders";
import styles from "./EmptyState.module.css";

/* The honest state for a section whose content does not exist yet. It is
   visible in development and to the team, and the section that contains it is
   not rendered in production. NN/g: missing or stale content makes users
   distrust the whole site, so an empty Projects or Partners band never ships.
   On the public site it renders nothing (lib/placeholders.ts). */
export function EmptyState({ children }: { children: React.ReactNode }) {
  if (!SHOW_PLACEHOLDERS) return null;
  return (
    <div className={styles.root}>
      <p className={styles.text}>{children}</p>
    </div>
  );
}
