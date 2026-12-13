import { Container } from "@/design-system/primitives/Container";
import { Photo } from "@/design-system/atoms/Photo/Photo";
import { HeroVideo } from "@/design-system/atoms/HeroVideo/HeroVideo";
import { Scrim } from "@/design-system/atoms/Scrim/Scrim";
import { Statement } from "@/design-system/atoms/Statement/Statement";
import { Reveal } from "@/design-system/atoms/Reveal/Reveal";
import { SmartLink } from "@/design-system/atoms/SmartLink/SmartLink";
import { Carousel } from "@/design-system/organisms/Carousel/Carousel";
import { MediaCard } from "@/design-system/molecules/MediaCard/MediaCard";
import { EmptyState } from "@/design-system/molecules/EmptyState/EmptyState";
import { CHAPTERS } from "@/content/milestones";
import { TEAM } from "@/content/team";
import { MEDIA } from "@/media/manifest.generated";
import { getMessages } from "@/i18n/locales";
import { sec, hdg, lst, itm, btn } from "@/lib/ids";
import type { Locale } from "@/i18n/routes";
import styles from "./StoriaView.module.css";

/* The story as a scroll: a lab timelapse opens it, four chapters follow
 * down a vertical line that draws itself as you read, then the archive, then
 * the next chapter, which is an invitation.
 *
 * The line is a CSS scroll-driven animation, no script: where the browser
 * lacks animation-timeline the line is simply drawn in full. Chapters enter
 * through Reveal, which collapses to static under reduced motion. */
export function StoriaView({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const p = t.pages.storia;
  const scrim = MEDIA["img-sto-00-hero"]?.scrimOpacity ?? 0.62;
  return (
    <>
      <section id={sec(50, "storia")} className={styles.hero}>
        <div className={styles.heroMedia}>
          <Photo id="img-sto-00-hero" alt={p.videoAlt} sizes="100vw" priority />
          <HeroVideo name="storia" posterId="img-sto-00-hero" />
          <Scrim opacity={scrim} />
        </div>
        <Container>
          <div className={styles.heroContent}>
            <Statement id={hdg(50, "storia")} as="h1" size="lg" tone="paper" onPhoto>
              {p.statement}
            </Statement>
            <p className={styles.heroLead}>{p.lead}</p>
          </div>
        </Container>
      </section>

      <section id={sec(51, "storia-capitoli")} className={styles.story} aria-label={p.chaptersLabel}>
        <Container>
          <div className={styles.track}>
          <span aria-hidden="true" className={styles.line} />
          <ol id={lst(51, "capitoli")} className={styles.chapters}>
            {CHAPTERS.map((c) => (
              <li key={c.id} id={itm(51, "capitolo", c.id)} className={styles.chapter}>
                <span aria-hidden="true" className={styles.dot} />
                <Reveal>
                  <div className={styles.chapterGrid}>
                    <div className={styles.text}>
                      <p className={styles.year}>
                        {c.year}
                        {c.unconfirmed ? <span className={styles.todo}>{p.unconfirmed}</span> : null}
                      </p>
                      <h2 id={hdg(51, c.id)} className={styles.title}>{c.title[locale]}</h2>
                      <p className={styles.body}>{c.body[locale]}</p>
                      <ul id={lst(51, `tappe-${c.id}`)} className={styles.milestones}>
                        {c.milestones.map((m) => (
                          <li key={m.id} id={itm(51, "tappa", m.id)} className={styles.milestone}>
                            <span className={styles.date}>{m.date[locale]}</span>
                            <span>{m.text[locale]}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className={c.images.length > 1 ? `${styles.photos} ${styles.pair}` : styles.photos}>
                      {c.images.map((im) => (
                        <div key={im.id} className={styles.photo}>
                          <Photo id={im.id} alt={im.alt[locale]} sizes="(max-width: 899px) 90vw, 480px" />
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
          </div>
        </Container>
      </section>

      <section id={sec(53, "storia-archive")} className={styles.archive}>
        <Container>
          <h2 id={hdg(53, "archive")} className={styles.archiveHeading}>{p.gallery.heading}</h2>
          <Carousel
            id="lst-53-archive"
            label={p.gallery.label}
            prevLabel={p.gallery.prev}
            nextLabel={p.gallery.next}
          >
            <MediaCard imageId="img-sto-02-germogli"  alt={p.gallery.a.body} kicker={p.gallery.a.kicker} title={p.gallery.a.title} body={p.gallery.a.body} />
            <MediaCard imageId="img-sto-03-teca"      alt={p.gallery.b.body} kicker={p.gallery.b.kicker} title={p.gallery.b.title} body={p.gallery.b.body} />
            <MediaCard imageId="img-sto-20-teca-buio" alt={p.gallery.c.body} kicker={p.gallery.c.kicker} title={p.gallery.c.title} body={p.gallery.c.body} />
            <MediaCard imageId="img-sto-21-frigo"     alt={p.gallery.d.body} kicker={p.gallery.d.kicker} title={p.gallery.d.title} body={p.gallery.d.body} />
            <MediaCard imageId="img-sto-22-cantiere"  alt={p.gallery.e.body} kicker={p.gallery.e.kicker} title={p.gallery.e.title} body={p.gallery.e.body} />
          </Carousel>
        </Container>
      </section>

      {/* The people, the last thing before the invitation: a history page ends
          on who is writing it now. */}
      <section id={sec(25, "team")} className={styles.team}>
        <Container>
          <h2 id={hdg(25, "team")} className={styles.teamHeading}>{p.teamHeading}</h2>
          {TEAM.length === 0 ? (
            <EmptyState>{p.teamEmpty}</EmptyState>
          ) : (
            <ul id="lst-25-team" className={styles.people}>
              {TEAM.map((m) => (
                <li key={m.id} id={`itm-25-team-${m.id}`} className={styles.person}>
                  <span className={styles.avatar}>
                    {m.photo ? (
                      <Photo id={m.photo} alt={m.placeholder ? p.teamPortraitAlt : m.name} sizes="140px" />
                    ) : null}
                  </span>
                  <span className={styles.name}>{m.name}</span>
                  <span className={styles.role}>{m.role[locale]}</span>
                  {m.org ? <span className={styles.org}>{p.founderAt} {m.org}</span> : null}
                  {m.placeholder ? <span className={styles.todo}>{p.teamTodo}</span> : null}
                </li>
              ))}
            </ul>
          )}
        </Container>
      </section>

      <section id={sec(54, "storia-futuro")} className={styles.future}>
        <div id="div-54-futuro-panel" className={styles.futurePanel}>
          <h2 id={hdg(54, "futuro")} className={styles.futureHeading}>{p.futureHeading}</h2>
          <p className={styles.futureBody}>{p.futureBody}</p>
          <div className={styles.futureCtas}>
            <SmartLink id={btn(54, "team")} routeId="unisciti" hash="candidatura" locale={locale} variant="inverse" withArrow>
              {t.cta.joinTeam}
            </SmartLink>
            <SmartLink id={btn(54, "progetti")} routeId="progetti" locale={locale} variant="ghost" withArrow>
              {p.futureProjects}
            </SmartLink>
          </div>
        </div>
      </section>
    </>
  );
}
