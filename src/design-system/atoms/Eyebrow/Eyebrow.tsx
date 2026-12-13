import type { ElementType } from "react";
import styles from "./Eyebrow.module.css";

export function Eyebrow({
  children, as: Tag = "p", rule = false, id, onPhoto = false,
}: {
  children: React.ReactNode; as?: ElementType; rule?: boolean; id?: string; onPhoto?: boolean;
}) {
  return (
    <Tag
      id={id}
      className={`sg-eyebrow ${styles.root} ${rule ? styles.rule : ""}`}
      data-on-photo={onPhoto || undefined}
    >
      <span>{children}</span>
    </Tag>
  );
}
