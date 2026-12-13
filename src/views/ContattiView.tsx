import { Container } from "@/design-system/primitives/Container";
import { Statement } from "@/design-system/atoms/Statement/Statement";
import { Photo } from "@/design-system/atoms/Photo/Photo";
import { Logo } from "@/design-system/atoms/Logo/Logo";
import { CONTACTS } from "@/content/contacts";
import { getMessages } from "@/i18n/locales";
import { sec, hdg } from "@/lib/ids";
import type { Locale } from "@/i18n/routes";
import { SHOW_PLACEHOLDERS, isPlaceholder } from "@/lib/placeholders";
import styles from "./ContattiView.module.css";

/* Who to write to, then the lab location and the weekly meeting time. The
   footer only links here; the addresses live on this page alone. No form:
   there is no backend, no ESP and no consent copy, and a form that goes
   nowhere is worse than an address that works. */
function initials(name: string) {
  return name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
}

export function ContattiView({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const p = t.pages.contatti;
  const blocks = [
    { key: "address", heading: p.addressHeading, body: p.address },
    { key: "meeting", heading: p.meetingHeading, body: p.meeting },
    { key: "write", heading: p.writeHeading, body: p.write },
  ].filter((b) => SHOW_PLACEHOLDERS || !isPlaceholder(b.body));
  return (
    <>
      <section id={sec(80, "contatti-hero")} className={styles.hero}>
        <Container>
          <Statement as="h1" size="md" measure="18ch">{p.statement}</Statement>
        </Container>
      </section>

      {/* A face, a name, what they answer for, the address. The team mailbox
          carries the brand mark; a person without a portrait yet shows their
          initials. */}
      <section id={sec(82, "contatti-persone")} className={styles.people}>
        <Container>
          <h2 id={hdg(82, "persone")} className={styles.peopleHeading}>{p.peopleHeading}</h2>
          <ul id="lst-82-contatti" className={styles.cards}>
            {CONTACTS.map((c) => (
              <li key={c.id} id={`itm-82-contatto-${c.id}`} className={styles.card}>
                <span className={styles.avatar} aria-hidden={c.photo ? undefined : true}>
                  {c.photo ? (
                    <Photo id={c.photo} alt={c.name} sizes="120px" />
                  ) : c.mark ? (
                    <Logo size={52} tone="ink" label="" />
                  ) : (
                    <span className={styles.initials}>{initials(c.name)}</span>
                  )}
                </span>
                <span className={styles.name}>{c.name}</span>
                {c.role ? <span className={styles.role}>{c.role[locale]}</span> : null}
                <a href={`mailto:${c.email}`} className={styles.mail}>{c.email}</a>
                {c.placeholder ? <span className={styles.todo}>{p.peopleTodo}</span> : null}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id={sec(81, "contatti-details")} className={styles.details}>
        <Container>
          <div className={styles.grid}>
            {blocks.length > 0 ? (
              <dl className={styles.list}>
                {blocks.map((b) => (
                  <div key={b.key} id={hdg(81, b.key)} className={styles.row}>
                    <dt className="sg-eyebrow">{b.heading}</dt>
                    <dd className={styles.body}>{b.body}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            <div className={styles.media}>
              <Photo id="img-con-01-banco" alt={p.imageAlt} sizes="(max-width: 899px) 100vw, 46vw" />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
