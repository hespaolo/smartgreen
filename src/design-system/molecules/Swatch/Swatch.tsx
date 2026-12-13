"use client";
import { useEffect, useState } from "react";
import styles from "./Swatch.module.css";

/* One brand colour: a chip, its name, what it is for, and its hex, which a
   tap copies. The whole tile is the button, because the hex is the one thing
   anyone comes to this page to take away. Where the clipboard is refused the
   hex is still plain selectable text, so nothing is lost. */
export function Swatch({
  id, name, role, hex, copyLabel, copiedLabel, copyHint,
}: {
  id: string; name: string; role: string; hex: string;
  copyLabel: string; copiedLabel: string; copyHint: string;
}) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(true);
    } catch {
      /* Clipboard blocked: the hex stays visible and selectable. */
    }
  };

  return (
    <button
      id={id}
      type="button"
      className={styles.root}
      onClick={copy}
      aria-label={`${copyLabel} ${name} ${hex}`}
    >
      <span className={styles.chip} style={{ background: hex }} aria-hidden="true" />
      <span className={styles.text}>
        <span className={styles.name}>{name}</span>
        <span className={styles.role}>{role}</span>
        <span className={styles.row}>
          <span className={styles.hex}>{hex}</span>
          <span className={styles.hint} aria-live="polite">{copied ? copiedLabel : copyHint}</span>
        </span>
      </span>
    </button>
  );
}
