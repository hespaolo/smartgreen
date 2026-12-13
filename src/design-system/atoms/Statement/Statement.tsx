import type { ElementType } from "react";
import styles from "./Statement.module.css";

/* The brand's loudest voice. Serif always, per the Vision and Mission pages
   of the brand book. Measure is capped so lines stack two or three deep.
 *
   size and tone are data attributes, not bare classes, on purpose. The global
   .sg-statement utility in base.css has to stay complete so the token folder
   can be lifted into a plain HTML artifact, which means it also declares
   colour and font-size. A bare module class ties with it on specificity and is
   then resolved by CSS source order, which is not stable: adding a client
   boundary elsewhere in the tree once reordered the chunks and silently
   rendered this component ink on a dark photograph. An attribute selector
   wins outright and cannot be reordered out of the way. */
export function Statement({
  children, as: Tag = "p", size = "md", tone = "ink", measure, id, onPhoto = false,
}: {
  children: React.ReactNode;
  as?: ElementType;
  size?: "sm" | "md" | "lg";
  tone?: "ink" | "paper";
  measure?: string;
  id?: string;
  onPhoto?: boolean;
}) {
  return (
    <Tag
      id={id}
      data-on-photo={onPhoto || undefined}
      data-size={size}
      data-tone={tone}
      className={`sg-statement ${styles.root}`}
      style={measure ? { maxWidth: measure } : undefined}
    >
      {children}
    </Tag>
  );
}
