import { PageHero } from "@/design-system/organisms/PageHero/PageHero";
import { Band } from "@/design-system/organisms/Band/Band";
import { Container } from "@/design-system/primitives/Container";
import { Carousel } from "@/design-system/organisms/Carousel/Carousel";
import { MediaCard } from "@/design-system/molecules/MediaCard/MediaCard";
import { EmptyState } from "@/design-system/molecules/EmptyState/EmptyState";
import { getMessages } from "@/i18n/locales";
import { sec, hdg } from "@/lib/ids";
import type { Locale } from "@/i18n/routes";
import { SHOW_PLACEHOLDERS } from "@/lib/placeholders";
import styles from "./SpazioView.module.css";

/* The Greenspace surface. The scope is set on <html> by this route's own root
   layout, so the header, the footer and every token are already in the unit's
   brand by the time this view renders: nothing here wraps or branches.
 *
   The pointy mark appears on these routes and in homepage band 8, and nowhere
   else. The Logo guard enforces it. */
export function SpazioView({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const p = t.pages.spazio;
  return (
    <>
      <PageHero
        id={sec(60, "spazio-hero")}
        imageId="img-spa-01-hero"
        alt={p.imageAlt}
        statement={p.statement}
        lead={p.lead}
      />

      {/* A two column argument rather than a stacked text band, so this page
          does not repeat the shape of /metodo. */}
      <section id={sec(61, "spazio-why")} className={styles.why}>
        <Container>
          <div className={styles.whyGrid}>
            <h2 id={hdg(61, "why")} className={styles.whyHeading}>{p.whyHeading}</h2>
            <p className={styles.whyBody}>{p.why}</p>
          </div>
        </Container>
      </section>

      {/* docs/principi.md §3 says the more ambitious horizontal treatment belongs
          on /spazio if anywhere. This is that, and it is still a native
          scroller rather than a hijack. */}
      <section id={sec(63, "spazio-rig")} className={styles.rig}>
        <Container>
          <h2 id={hdg(63, "rig")} className={styles.heading}>{p.gallery.heading}</h2>
          <Carousel
            id="lst-63-rig"
            label={p.gallery.label}
            prevLabel={p.gallery.prev}
            nextLabel={p.gallery.next}
          >
            <MediaCard imageId="img-spa-02-terriccio" alt={p.gallery.a.body} kicker={p.gallery.a.kicker} title={p.gallery.a.title} body={p.gallery.a.body} />
            <MediaCard imageId="img-spa-03-astrotuber" alt={p.gallery.b.body} kicker={p.gallery.b.kicker} title={p.gallery.b.title} body={p.gallery.b.body} />
            <MediaCard imageId="img-spa-04-regolite" alt={p.gallery.c.body} kicker={p.gallery.c.kicker} title={p.gallery.c.title} body={p.gallery.c.body} />
          </Carousel>
        </Container>
      </section>

      {/* Nothing but a placeholder yet: on the public site the band waits. */}
      {SHOW_PLACEHOLDERS ? (
      <Band
        id={sec(62, "spazio-work")}
        ground="quiet"
        locale={locale}
        heading={<h2 id={hdg(62, "work")} className={styles.heading}>{p.workHeading}</h2>}
        cta={{ routeId: "unisciti", label: t.sec_10_involved.team.cta, id: "btn-62-unisciti" }}
      >
        <EmptyState>{p.workEmpty}</EmptyState>
      </Band>
      ) : null}
    </>
  );
}
