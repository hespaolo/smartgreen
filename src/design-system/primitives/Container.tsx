import type { ReactNode } from "react";
import styles from "./Container.module.css";

export function Container({
  children, width = "default", className,
}: { children: ReactNode; width?: "default" | "wide" | "narrow"; className?: string }) {
  return <div className={[styles.root, styles[width], className].filter(Boolean).join(" ")}>{children}</div>;
}
