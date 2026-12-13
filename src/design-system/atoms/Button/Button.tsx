import { Arrow } from "@/design-system/atoms/Arrow/Arrow";
import styles from "./Button.module.css";

export type ButtonVariant = "text" | "primary" | "secondary" | "inverse" | "ghost";

/* Class names for a button look, for markup that has to own its element (a
   next/link, a submit with state). Everything else renders <Button>. */
export function buttonClass(variant: ButtonVariant = "primary", opts: { large?: boolean } = {}) {
  return [styles.root, styles[variant], opts.large ? styles.large : null].filter(Boolean).join(" ");
}
export const iconButtonClass = `${styles.root} ${styles.icon}`;

/* A button for what is not an internal route: a file to download, an
   external page, a form action. Internal routes go through SmartLink, which
   wears the same classes, so the two can never drift apart. */
export function Button({
  children, variant = "primary", withArrow = false, large = false,
  href, download, type = "button", id, className,
}: {
  children: React.ReactNode;
  variant?: ButtonVariant;
  withArrow?: boolean;
  large?: boolean;
  /* With href it renders an anchor, without it a <button>. */
  href?: string;
  download?: boolean;
  type?: "button" | "submit";
  id?: string;
  className?: string;
}) {
  const cls = [buttonClass(variant, { large }), className].filter(Boolean).join(" ");
  const inner = <><span>{children}</span>{withArrow ? <Arrow /> : null}</>;
  return href
    ? <a id={id} className={cls} href={href} download={download || undefined}>{inner}</a>
    : <button id={id} className={cls} type={type}>{inner}</button>;
}
