import { Container } from "@/design-system/primitives/Container";
import { Photo } from "@/design-system/atoms/Photo/Photo";
import { HeroVideo } from "@/design-system/atoms/HeroVideo/HeroVideo";
import { Scrim } from "@/design-system/atoms/Scrim/Scrim";
import { Statement } from "@/design-system/atoms/Statement/Statement";
import { SmartLink } from "@/design-system/atoms/SmartLink/SmartLink";
import { MEDIA } from "@/media/manifest.generated";
import { sec, hdg, btn } from "@/lib/ids";
import type { Locale } from "@/i18n/routes";
import type { Messages } from "@/i18n/locales";
import { HeroCtaWatch } from "./HeroCtaWatch";
import styles from "./HeroBand.module.css";

/* Band 1. Two text elements: the statement and one CTA. No eyebrow, no
   tagline under the button, no trust strip, no scroll cue.
 *
   Dropping the eyebrow is both faithful and necessary. The brand book key
   visual (p.8) carries the lockup and the statement and nothing else, and the
   eyebrow was the one element on this frame that could not clear 4.5:1 at any
   acceptable scrim. The payoff it carried now sits in the footer.
 *
   The type sits bottom left over a bottom-up scrim, which is the key visual's
   own composition and the reason --scrim-photo runs upward. */
export function HeroBand({ locale, t }: { locale: Locale; t: Messages }) {
  const scrim = MEDIA["img-01-hero"]?.scrimOpacity ?? 0.62;
  return (
    <section id={sec(1, "hero")} className={styles.root}>
      <div className={styles.media}>
        <Photo id="img-01-hero" alt={t.sec_01_hero.imageAlt} sizes="100vw" priority />
        <HeroVideo />
        <Scrim opacity={scrim} from="top" />
      </div>
      <Container>
        <div className={styles.content}>
          <Statement id={hdg(1, "hero")} as="h1" size="lg" tone="paper" onPhoto>
            {t.sec_01_hero.statement}
          </Statement>
          {/* The site's two calls to action, and nothing else. */}
          <div className={styles.ctas}>
            <SmartLink id={btn(1, "entra-nel-team")} routeId="unisciti" query="t=team" hash="modulo" locale={locale} variant="inverse" withArrow>
              {t.cta.joinTeam}
            </SmartLink>
            <SmartLink id={btn(1, "preventivo")} routeId="unisciti" query="t=progetto" hash="modulo" locale={locale} variant="ghost" withArrow>
              {t.cta.quote}
            </SmartLink>
          </div>
          <HeroCtaWatch targetId={btn(1, "preventivo")} />
        </div>
      </Container>
    </section>
  );
}
