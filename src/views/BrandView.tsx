import { EditorialOpener } from "@/design-system/organisms/EditorialOpener/EditorialOpener";
import { Container } from "@/design-system/primitives/Container";
import { Statement } from "@/design-system/atoms/Statement/Statement";
import { Button } from "@/design-system/atoms/Button/Button";
import { LogoLockup } from "@/design-system/molecules/LogoLockup/LogoLockup";
import { Swatch } from "@/design-system/molecules/Swatch/Swatch";
import { BrandScope } from "@/design-system/primitives/BrandScope";
import { DesignSystem } from "@/sections/brand/DesignSystem";
import { BRAND_UNITS, BRAND_COLOURS, BRAND_TYPEFACES, type BrandUnitId } from "@/content/brand";
import { getMessages } from "@/i18n/locales";
import { sec, hdg, lst, itm, btn } from "@/lib/ids";
import type { Locale } from "@/i18n/routes";
import styles from "./BrandView.module.css";

/* Brand guidelines. Not in the navigation: this is a reference page for the
   team and for anyone who has to put the mark on something, so it is reached
   from the footer and from a link someone sends you.
 *
   The payoff, the vision and the mission are canonical strings from the brand
   book. They stay in Italian in both locales until the client signs off a
   translation, which the i18n check enforces.
 *
   Then the three marks on their own grounds, the colours, the typefaces and
   the rules, in the order someone putting the mark on a poster needs them,
   and the book last for everything else. The facts (hex, typeface names,
   files) come from src/content/brand.ts, the words from pages.brand. */
export function BrandView({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const p = t.pages.brand;
  const lines = [
    { key: "payoff", heading: p.payoffHeading, value: p.payoff },
    { key: "vision", heading: p.visionHeading, value: p.vision },
    { key: "mission", heading: p.missionHeading, value: p.mission },
  ];
  return (
    <>
      <EditorialOpener id={sec(120, "brand")} statement={p.statement} lead={p.lead} />

      <section id={sec(121, "brand-parole")} className={styles.words}>
        <div className={styles.inner}>
          {lines.map((l) => (
            <div key={l.key} id={`itm-121-brand-${l.key}`} className={styles.item}>
              <h2 className="sg-eyebrow">{l.heading}</h2>
              <Statement as="p" size="sm" measure="20ch">{l.value}</Statement>
            </div>
          ))}
        </div>
      </section>

      <section id={sec(123, "brand-marchi")} className={styles.section} aria-labelledby={hdg(123, "brand-marchi")}>
        <Container>
          <header className={styles.head}>
            <h2 id={hdg(123, "brand-marchi")} className={styles.heading}>{p.marksHeading}</h2>
            <p className={styles.lead}>{p.marksLead}</p>
          </header>
          <ul id={lst(123, "brand-marchi")} className={styles.marks}>
            {BRAND_UNITS.map((u) => (
              <li key={u.id} id={itm(123, "brand-marchi", u.id)}>
                <MarkCard unit={u.id} name={u.name} file={u.mark} body={p.marks[u.id]}
                  label={labelFor(u.id, t.a11y)} download={p.markDownload} format={p.markFormat} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id={sec(124, "brand-colori")} className={styles.section} aria-labelledby={hdg(124, "brand-colori")}>
        <Container>
          <header className={styles.head}>
            <h2 id={hdg(124, "brand-colori")} className={styles.heading}>{p.coloursHeading}</h2>
            <p className={styles.lead}>{p.coloursLead}</p>
          </header>
          <div className={styles.colourGrid}>
          {BRAND_COLOURS.map((g) => (
            <div key={g.unit} id={itm(124, "brand-colori", g.unit)}
              className={`${styles.colourGroup} ${g.unit === "green" ? styles.colourWide : ""}`}>
              <h3 className="sg-eyebrow">{BRAND_UNITS.find((u) => u.id === g.unit)?.name}</h3>
              <ul className={styles.swatches}>
                {g.swatches.map((c) => (
                  <li key={c.key}>
                    <Swatch
                      id={btn(124, `colore-${c.key}`)}
                      name={p.swatches[c.key].name}
                      role={p.swatches[c.key].role}
                      hex={c.hex}
                      copyLabel={p.copyLabel}
                      copiedLabel={p.copied}
                      copyHint={p.copy}
                    />
                  </li>
                ))}
              </ul>
            </div>
          ))}
          </div>
        </Container>
      </section>

      <section id={sec(125, "brand-caratteri")} className={styles.section} aria-labelledby={hdg(125, "brand-caratteri")}>
        <Container>
          <header className={styles.head}>
            <h2 id={hdg(125, "brand-caratteri")} className={styles.heading}>{p.typeHeading}</h2>
          </header>
          <ul id={lst(125, "brand-caratteri")} className={styles.faces}>
            {BRAND_TYPEFACES.map((f) => (
              <li key={f.key} id={itm(125, "brand-caratteri", f.key)} className={styles.face} style={{ fontFamily: f.family }}>
                <span className={styles.glyphs} aria-hidden="true">Aa</span>
                <div className={styles.faceText}>
                  <h3 className={styles.faceName}>{f.name}</h3>
                  <p className={styles.faceRole}>{p.type[f.key]}</p>
                  <p className={styles.alphabet} aria-hidden="true">
                    ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz<br />0123456789 .,;:?!&amp;
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id={sec(126, "brand-regole")} className={styles.section} aria-labelledby={hdg(126, "brand-regole")}>
        <Container>
          <header className={styles.head}>
            <h2 id={hdg(126, "brand-regole")} className={styles.heading}>{p.rulesHeading}</h2>
          </header>
          <ol id={lst(126, "brand-regole")} className={styles.rules}>
            {p.rules.map((r, i) => (
              <li key={i} id={itm(126, "brand-regole", String(i + 1))} className={styles.rule}>
                <span className={styles.ruleNum} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <p>{r}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <DesignSystem locale={locale} t={t} />

      <section id={sec(122, "brand-book")} className={styles.book}>
        <Container>
          <div className={styles.bookPanel}>
            <h2 id={hdg(122, "brand-book")} className={styles.bookHeading}>{p.bookHeading}</h2>
            <p className={styles.bookBody}>{p.bookBody}</p>
            {/* A download, not a route: it leaves the app, so it is a plain
                anchor and the transition layer lets it through untouched. */}
            <Button id="btn-122-brand-book" href="/brand/smartgreen-brand-book.pdf" download withArrow className={styles.download}>
              {p.bookCta}
            </Button>
            <p className={styles.meta}>{p.bookMeta}</p>
          </div>
        </Container>
      </section>
    </>
  );
}

function labelFor(unit: BrandUnitId, a11y: { logoGreen: string; logoGreenspace: string; logoTerra: string }) {
  return unit === "greenspace" ? a11y.logoGreenspace : unit === "terra" ? a11y.logoTerra : a11y.logoGreen;
}

/* Each mark on its own ground. Space and Terra sit inside their scope, which
   is what lets the pointy mark render at all and repaints the card in the
   unit's colours; the parent sits on the sky of the brand book. */
function MarkCard({
  unit, name, file, body, label, download, format,
}: {
  unit: BrandUnitId; name: string; file: string; body: string;
  label: string; download: string; format: string;
}) {
  const card = (
    <div className={`${styles.markCard} ${unit === "green" ? styles.markParent : styles.markUnit}`}>
      <div className={styles.markStage}>
        <LogoLockup unit={unit} size={56} tone={unit === "green" ? "ink" : "paper"} label={label} />
      </div>
      <div className={styles.markText}>
        <h3 className={styles.markName}>{name}</h3>
        <p className={styles.markBody}>{body}</p>
        {/* A file, not a route: a plain anchor the transition layer ignores. */}
        <a id={btn(123, `simbolo-${unit}`)} className={styles.markLink} href={file} download>
          <span>{download}</span>
          <span className={styles.markFormat}>{format}</span>
        </a>
      </div>
    </div>
  );
  return unit === "green" ? card : <BrandScope brand={unit}>{card}</BrandScope>;
}
