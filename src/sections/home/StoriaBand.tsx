import { Band } from "@/design-system/organisms/Band/Band";
import { EmptyState } from "@/design-system/molecules/EmptyState/EmptyState";
import { CHAPTERS } from "@/content/milestones";
import { sec, hdg, lst } from "@/lib/ids";
import type { Locale } from "@/i18n/routes";
import type { Messages } from "@/i18n/locales";
import styles from "./StoriaBand.module.css";

/* Band 7. A compressed horizontal axis: the years sit on one hairline with a
   single line under each. The full vertical spine lives on /storia. Never a
   carousel: an arrow that hides most of the entries is the wrong affordance
   for a section whose whole job is accumulation. */
export function StoriaBand({ locale, t }: { locale: Locale; t: Messages }) {
  /* One stop per chapter: its year and its title. */
  const stops = CHAPTERS.map((c) => ({ id: c.id, date: c.year, title: c.title }));
  return (
    <Band
      id={sec(7, "storia")}
      ground="quiet"
      locale={locale}
      heading={<h2 id={hdg(7, "storia")} className={styles.heading}>{t.sec_07_storia.heading}</h2>}
      cta={{ routeId: "storia", label: t.sec_07_storia.cta, id: "btn-07-storia" }}
    >
      <p className={styles.intro}>{t.sec_07_storia.body}</p>

      {stops.length === 0 ? (
        <EmptyState>{t.sec_07_storia.empty}</EmptyState>
      ) : (
        <ol id={lst(7, "storia")} className={styles.axis}>
          {stops.slice(0, 5).map((m) => (
            <li key={m.id} className={styles.stop}>
              <span className={styles.year}>{m.date}</span>
              <p className={styles.label}>{m.title[locale]}</p>
            </li>
          ))}
        </ol>
      )}
    </Band>
  );
}
