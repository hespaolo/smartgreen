import { Band } from "@/design-system/organisms/Band/Band";
import { EmptyState } from "@/design-system/molecules/EmptyState/EmptyState";
import { Photo } from "@/design-system/atoms/Photo/Photo";
import { Reveal } from "@/design-system/atoms/Reveal/Reveal";
import { PROJECTS } from "@/content/projects";
import { sec, hdg, lst } from "@/lib/ids";
import type { Locale } from "@/i18n/routes";
import type { Messages } from "@/i18n/locales";
import styles from "./ProjectsBand.module.css";

/* Band 6. An editorial photo index, not a row of cards: columns sit on
   staggered baselines, the category kicker runs to the left of the title,
   and nothing is boxed or shadowed. Cell count always equals item count. */
export function ProjectsBand({ locale, t }: { locale: Locale; t: Messages }) {
  return (
    <Band
      id={sec(6, "projects")}
      ground="paper"
      locale={locale}
      heading={<h2 id={hdg(6, "projects")} className={styles.heading}>{t.sec_06_projects.heading}</h2>}
      cta={{ routeId: "progetti", label: t.sec_06_projects.cta, id: "btn-06-progetti" }}
    >

      {PROJECTS.length === 0 ? (
        <EmptyState>{t.sec_06_projects.empty}</EmptyState>
      ) : (
        <ul id={lst(6, "projects")} className={styles.grid} data-count={PROJECTS.length}>
          {PROJECTS.map((p, i) => (
            <Reveal key={p.slug} as="li" index={i}>
              <article className={styles.item} style={{ ["--offset" as string]: i % 2 }}>
                <div className={styles.media}>
                  <Photo
                    id={p.images[0]!.id}
                    alt={p.title[locale]}
                    /* A lone project spans the band, so it must not ask for
                       a third-width file. */
                    sizes={PROJECTS.length === 1 ? "(max-width: 899px) 100vw, 80vw" : "(max-width: 899px) 100vw, 30vw"}
                  />
                </div>
                <div className={styles.meta}>
                  {p.year ? <span className={styles.year}>{p.year}</span> : null}
                  <h3 className={styles.title}>{p.title[locale]}</h3>
                </div>
                <p className={styles.summary}>{p.summary[locale]}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      )}
    </Band>
  );
}
