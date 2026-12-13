import { Band } from "@/design-system/organisms/Band/Band";
import { Container } from "@/design-system/primitives/Container";
import { Eyebrow } from "@/design-system/atoms/Eyebrow/Eyebrow";
import { PARTNERS, type Partner } from "@/content/partners";
import { sec, eyb, lst, itm } from "@/lib/ids";
import type { Locale } from "@/i18n/routes";
import type { Messages } from "@/i18n/locales";
import { PartnersMarquee } from "./PartnersMarquee";
import styles from "./PartnersBand.module.css";

/* Band 11. The logos run as an endless marquee: the track holds the list
   twice and wraps at half its width, so the seam never shows. It can be
   dragged by hand and picks up again on release (PartnersMarquee). The second
   copy is aria-hidden, so a screen reader hears each partner once. Below it,
   a small line names every partner with its relationship as plain text: the
   affiliation stays visible words (partners.ts), and crawlers get the names
   the logos only draw. Reduced motion stops the track and lets it wrap. */
function Logo({ p, id }: { p: Partner; id?: string }) {
  return (
    <li id={id} className={styles.item}>
      {p.placeholder || !p.logo ? (
        <span className={styles.placeholder}>{p.name}</span>
      ) : (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img className={styles.logo} src={p.logo} alt={p.name} loading="lazy" decoding="async" />
      )}
    </li>
  );
}

export function PartnersBand({ locale, t }: { locale: Locale; t: Messages }) {
  if (PARTNERS.length === 0) return null;
  const s = t.sec_11_partners;
  return (
    <Band id={sec(11, "partners")} ground="paper" locale={locale} full>
      <Container>
        <Eyebrow id={eyb(11, "partners")} rule>{s.eyebrow}</Eyebrow>
      </Container>
      <PartnersMarquee>
          <ul id={lst(11, "partners")} className={styles.list}>
            {PARTNERS.map((p) => <Logo key={p.id} p={p} id={itm(11, "partners", p.id)} />)}
          </ul>
          <ul className={styles.list} aria-hidden="true">
            {PARTNERS.map((p) => <Logo key={p.id} p={p} />)}
          </ul>
      </PartnersMarquee>
      <Container>
        <p id="txt-11-partners-names" className={styles.names}>
          {s.intro}{" "}
          {PARTNERS.map((p, i) => (
            <span key={p.id}>
              {p.href ? <a href={p.href} rel="noopener">{p.name}</a> : p.name} ({p.relationship[locale]})
              {i < PARTNERS.length - 1 ? ", " : "."}
            </span>
          ))}
        </p>
      </Container>
    </Band>
  );
}
