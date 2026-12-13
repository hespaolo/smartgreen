import { PageHero } from "@/design-system/organisms/PageHero/PageHero";
import { Band } from "@/design-system/organisms/Band/Band";
import { Container } from "@/design-system/primitives/Container";
import { Carousel } from "@/design-system/organisms/Carousel/Carousel";
import { FullBleedPhoto } from "@/design-system/organisms/FullBleedPhoto/FullBleedPhoto";
import { MediaCard } from "@/design-system/molecules/MediaCard/MediaCard";
import { EmptyState } from "@/design-system/molecules/EmptyState/EmptyState";
import { getMessages } from "@/i18n/locales";
import { sec, hdg, lst } from "@/lib/ids";
import type { Locale } from "@/i18n/routes";
import styles from "./TerraView.module.css";

/* The Smart Green Terra surface: hydroponics, aeroponics, and the growth
   prediction model they feed. Like /spazio, the scope is set on <html> by
   this route's own root layout, so nothing here wraps or branches.
 *
   Bands are numbered from 100, the next free block after serre's 90s. */
export function TerraView({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const p = t.pages.terra;
  return (
    <>
      <PageHero
        id={sec(100, "terra-hero")}
        imageId="img-ter-01-hero"
        alt={p.imageAlt}
        statement={p.statement}
        lead={p.lead}
      />

      <section id={sec(101, "terra-why")} className={styles.why}>
        <Container>
          <div className={styles.whyGrid}>
            <h2 id={hdg(101, "why")} className={styles.whyHeading}>{p.whyHeading}</h2>
            <p className={styles.whyBody}>{p.why}</p>
          </div>
        </Container>
      </section>

      {/* The two methods side by side, because the page is about the pair and
          neither is the lead. */}
      <section id={sec(102, "terra-methods")} className={styles.methods}>
        <Container>
          <h2 id={hdg(102, "methods")} className={styles.heading}>{p.methodsHeading}</h2>
          <ul id={lst(102, "methods")} className={styles.methodList}>
            <li id="itm-102-methods-idro" className={styles.method}>
              <h3 className={styles.methodName}>{p.hydroName}</h3>
              <p className={styles.methodBody}>{p.hydro}</p>
            </li>
            <li id="itm-102-methods-aero" className={styles.method}>
              <h3 className={styles.methodName}>{p.aeroName}</h3>
              <p className={styles.methodBody}>{p.aero}</p>
            </li>
          </ul>
        </Container>
      </section>

      <section id={sec(103, "terra-rig")} className={styles.rig}>
        <Container>
          <h2 id={hdg(103, "rig")} className={styles.heading}>{p.gallery.heading}</h2>
          <Carousel
            id="lst-103-rig"
            label={p.gallery.label}
            prevLabel={p.gallery.prev}
            nextLabel={p.gallery.next}
          >
            <MediaCard imageId="img-ter-02-radici"    alt={p.gallery.a.body} kicker={p.gallery.a.kicker} title={p.gallery.a.title} body={p.gallery.a.body} />
            <MediaCard imageId="img-ter-03-impollina" alt={p.gallery.b.body} kicker={p.gallery.b.kicker} title={p.gallery.b.title} body={p.gallery.b.body} />
            <MediaCard imageId="img-ter-04-sensori"   alt={p.gallery.c.body} kicker={p.gallery.c.kicker} title={p.gallery.c.title} body={p.gallery.c.body} />
            <MediaCard imageId="img-ter-05-frutto"    alt={p.gallery.d.body} kicker={p.gallery.d.kicker} title={p.gallery.d.title} body={p.gallery.d.body} />
            <MediaCard imageId="img-ter-07-teca-vetrina"  alt={p.gallery.e.body} kicker={p.gallery.e.kicker} title={p.gallery.e.title} body={p.gallery.e.body} />
            <MediaCard imageId="img-ter-08-teca-legno"    alt={p.gallery.f.body} kicker={p.gallery.f.kicker} title={p.gallery.f.title} body={p.gallery.f.body} />
            <MediaCard imageId="img-ter-09-teca-cartello" alt={p.gallery.g.body} kicker={p.gallery.g.kicker} title={p.gallery.g.title} body={p.gallery.g.body} />
          </Carousel>
        </Container>
      </section>

      <FullBleedPhoto
        id={sec(104, "terra-photo")}
        imageId="img-ter-06-fiori"
        alt={p.photoAlt}
        ratio="21/9"
      />

      <Band
        id={sec(105, "terra-ml")}
        ground="quiet"
        locale={locale}
        heading={<h2 id={hdg(105, "ml")} className={styles.heading}>{p.mlHeading}</h2>}
        cta={{ routeId: "serre", label: p.cta, id: "btn-105-serre" }}
      >
        <p className={styles.mlBody}>{p.ml}</p>
        <EmptyState>{p.mlEmpty}</EmptyState>
      </Band>
    </>
  );
}
