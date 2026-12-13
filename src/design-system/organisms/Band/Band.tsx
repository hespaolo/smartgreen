import type { ReactNode } from "react";
import { Container } from "@/design-system/primitives/Container";
import { Eyebrow } from "@/design-system/atoms/Eyebrow/Eyebrow";
import { SmartLink } from "@/design-system/atoms/SmartLink/SmartLink";
import type { Locale, RouteId } from "@/i18n/routes";
import styles from "./Band.module.css";

/* The section shell. Three of the project's rules are structural here rather
   than left to review:

   1. cta is a single object, not an array. "One CTA per band, each pointing
      somewhere different" becomes a type error instead of a code comment.
   2. ground is a closed set, so a band cannot invent a fourth background tone.
   3. id is typed as `sec-${string}`, so the docs/principi.md §10 scheme holds.
   4. cta always sits top right, beside the heading: a band with a cta must
      pass its heading through `heading`, so the link can never drift to the
      bottom of one band and the top of the next. */
export type BandGround = "paper" | "quiet" | "brand" | "inverse" | "photo";

type BandCta = { routeId: RouteId; label: string; id?: string; hash?: string };

export function Band({
  id, ground = "paper", eyebrow, eyebrowId, heading, children, cta, locale, full = false, className,
}: {
  id: `sec-${string}`;
  ground?: BandGround;
  eyebrow?: string;
  eyebrowId?: string;
  children: ReactNode;
  locale: Locale;
  full?: boolean;
  className?: string;
} & (
  | { heading: ReactNode; cta?: BandCta }
  | { heading?: undefined; cta?: undefined }
)) {
  const body = (
    <>
      {eyebrow ? <Eyebrow id={eyebrowId} rule>{eyebrow}</Eyebrow> : null}
      {heading ? (
        <div className={styles.head}>
          <div className={styles.headMain}>{heading}</div>
          {cta ? (
            <SmartLink
              id={cta.id}
              routeId={cta.routeId}
              locale={locale}
              hash={cta.hash}
              withArrow
              className={styles.cta}
            >
              {cta.label}
            </SmartLink>
          ) : null}
        </div>
      ) : null}
      {children}
    </>
  );

  return (
    <section
      id={id}
      className={[styles.root, styles[ground], className].filter(Boolean).join(" ")}
    >
      {full ? body : <Container>{body}</Container>}
    </section>
  );
}
