import { Button, iconButtonClass } from "@/design-system/atoms/Button/Button";
import { SmartLink } from "@/design-system/atoms/SmartLink/SmartLink";
import { Arrow } from "@/design-system/atoms/Arrow/Arrow";
import { Eyebrow } from "@/design-system/atoms/Eyebrow/Eyebrow";
import { Statement } from "@/design-system/atoms/Statement/Statement";
import { Hairline } from "@/design-system/atoms/Hairline/Hairline";
import { Logo } from "@/design-system/atoms/Logo/Logo";
import { StepIcon, type StepKey } from "@/design-system/atoms/StepIcon/StepIcon";
import { MetricIcon } from "@/design-system/atoms/MetricIcon/MetricIcon";
import { Loader } from "@/design-system/atoms/Loader/Loader";
import { MediaCard } from "@/design-system/molecules/MediaCard/MediaCard";
import { StatTile } from "@/design-system/molecules/StatTile/StatTile";
import { StepRail } from "@/design-system/molecules/StepRail/StepRail";
import { TextField, SelectField } from "@/design-system/molecules/Field/Field";
import { Swatch } from "@/design-system/molecules/Swatch/Swatch";
import { BrandScope } from "@/design-system/primitives/BrandScope";
import { Container } from "@/design-system/primitives/Container";
import { GREENHOUSES } from "@/content/greenhouse";
import { sec, hdg, itm } from "@/lib/ids";
import type { Locale } from "@/i18n/routes";
import type { Messages } from "@/i18n/locales";
import styles from "./DesignSystem.module.css";

/* The design system, laid out atomically: tokens, atoms, molecules,
 * organisms. Nothing here is a picture of a component. Every specimen is the
 * component itself, imported from src/design-system and rendered with real
 * props, so what this section shows is by construction what the pages show.
 *
 * Under each specimen is where it lives: the component file, or the token in
 * src/styles/tokens/components.css that sizes it. Changing that one place is
 * how a button or an icon changes across the whole site. */

const DS = "src/design-system";
const TOKENS = "src/styles/tokens";

const TYPE_SCALE = [
  ["--size-display-2", "var(--font-heading)"],
  ["--size-display-3", "var(--font-heading)"],
  ["--size-h1", "var(--font-heading)"],
  ["--size-h3", "var(--font-heading)"],
  ["--size-body-lg", "var(--font-body)"],
  ["--size-body", "var(--font-body)"],
  ["--size-caption", "var(--font-body)"],
] as const;
const RADII = ["--radius-sm", "--radius-md", "--radius-lg", "--radius-panel", "--radius-pill"] as const;
const SPACES = ["--space-2", "--space-4", "--space-6", "--space-10", "--space-16"] as const;
const STEPS: StepKey[] = ["s1", "s2", "s3", "s4"];
const METRICS = ["temp", "humidity", "ph", "ec", "light"];

function Spec({ name, where, children, wide = false, full = false, tall = false, dark = false }: {
  name: string; where: string; children: React.ReactNode;
  wide?: boolean; full?: boolean; tall?: boolean; dark?: boolean;
}) {
  const span = [styles.spec, wide && styles.wide, full && styles.full, tall && styles.tall].filter(Boolean).join(" ");
  return (
    <figure className={span}>
      <div className={`${styles.stage} ${dark ? styles.dark : ""}`}>{children}</div>
      <figcaption className={styles.caption}>
        <code className={styles.name}>{name}</code>
        <code className={styles.where}>{where}</code>
      </figcaption>
    </figure>
  );
}

function Group({ id, title, body, children }: { id: string; title: string; body: string; children: React.ReactNode }) {
  return (
    <div id={itm(127, "design-system", id)} className={styles.group}>
      <header className={styles.groupHead}>
        <h3 className={styles.groupTitle}>{title}</h3>
        <p className={styles.groupBody}>{body}</p>
      </header>
      <div className={styles.grid}>{children}</div>
    </div>
  );
}

export function DesignSystem({ locale, t }: { locale: Locale; t: Messages }) {
  const d = t.pages.brand.ds;
  const s = d.sample;
  const L = d.labels;
  const reading = GREENHOUSES[0]?.readings[0];
  const method = t.sec_04_method.steps;
  const steps = STEPS.map((k) => ({ key: k, label: method[k].label, body: method[k].body }));

  return (
    <section id={sec(127, "design-system")} className={styles.root} aria-labelledby={hdg(127, "design-system")}>
      <Container>
        <header className={styles.head}>
          <h2 id={hdg(127, "design-system")} className={styles.heading}>{d.heading}</h2>
          <p className={styles.lead}>{d.lead}</p>
        </header>

        <Group id="fondamenta" title={d.groups.foundations.title} body={d.groups.foundations.body}>
          <Spec name={L.type} where={`${TOKENS}/typography.css`} wide tall>
            <ul className={styles.typeList}>
              {TYPE_SCALE.map(([v, f]) => (
                <li key={v} style={{ fontSize: `var(${v})`, fontFamily: f }}>
                  <span>SmartGreen</span><code className={styles.token}>{v}</code>
                </li>
              ))}
            </ul>
          </Spec>
          <Spec name={L.radius} where={`${TOKENS}/radius.css`}>
            <div className={styles.radii}>
              {RADII.map((r) => (
                <div key={r} className={styles.radius}>
                  <span style={{ borderRadius: `var(${r})` }} />
                  <code className={styles.token}>{r}</code>
                </div>
              ))}
            </div>
          </Spec>
          <Spec name={L.spacing} where={`${TOKENS}/spacing.css`}>
            <div className={styles.spaces}>
              {SPACES.map((v) => (
                <div key={v} className={styles.space}>
                  <span style={{ width: `var(${v})` }} />
                  <code className={styles.token}>{v}</code>
                </div>
              ))}
            </div>
          </Spec>
        </Group>

        <Group id="atomi" title={d.groups.atoms.title} body={d.groups.atoms.body}>
          <Spec name={L.buttons} where={`${DS}/atoms/Button · ${TOKENS}/components.css (--button-*)`} wide>
            <div className={styles.row}>
              <Button variant="primary" withArrow>{s.primary}</Button>
              <Button variant="secondary" withArrow>{s.secondary}</Button>
              <SmartLink routeId="metodo" locale={locale} variant="text" withArrow>{s.text}</SmartLink>
            </div>
          </Spec>
          <Spec name={L.iconButtons} where={`${DS}/atoms/Button · --icon-button-*`}>
            <div className={styles.row}>
              <button type="button" className={iconButtonClass} aria-label={s.prev}><Arrow direction="left" /></button>
              <button type="button" className={iconButtonClass} aria-label={s.next}><Arrow /></button>
            </div>
          </Spec>
          <Spec name={L.onDark} where={`${DS}/atoms/Button (inverse, ghost)`} wide dark>
            <div className={styles.row}>
              <Button variant="inverse" withArrow>{s.primary}</Button>
              <Button variant="ghost" withArrow>{s.secondary}</Button>
            </div>
          </Spec>
          <Spec name={L.marks} where={`${DS}/atoms/Logo · public/brand/*.svg`}>
            <div className={styles.row}>
              <Logo unit="green" size={48} label={t.a11y.logoGreen} />
              <BrandScope brand="greenspace" className={styles.inlineScope}>
                <Logo unit="greenspace" size={48} tone="current" label={t.a11y.logoGreenspace} />
              </BrandScope>
            </div>
          </Spec>
          <Spec name={L.headings} where={`${DS}/atoms/Statement · Eyebrow · Hairline`} wide>
            <div className={styles.stack}>
              <Eyebrow rule>{s.eyebrow}</Eyebrow>
              <Statement size="sm" measure="22ch">{t.pages.brand.payoff}</Statement>
              <Hairline />
            </div>
          </Spec>
          <Spec name={L.loader} where={`${DS}/atoms/Loader`}>
            <Loader size={72} label={s.loading} />
          </Spec>
          <Spec name={L.icons} where={`${DS}/atoms/StepIcon · MetricIcon · --icon-stroke`} full>
            <div className={styles.icons}>
              {STEPS.map((k) => <StepIcon key={k} step={k} size={28} />)}
              {METRICS.map((m) => <MetricIcon key={m} name={m} size={28} />)}
              <Arrow />
            </div>
          </Spec>
        </Group>

        <Group id="molecole" title={d.groups.molecules.title} body={d.groups.molecules.body}>
          <Spec name={L.card} where={`${DS}/molecules/MediaCard`}>
            <div className={styles.cardWrap}>
              <MediaCard imageId="img-sto-02-germogli" alt={s.cardTitle} kicker={s.cardKicker} title={s.cardTitle} body={s.cardBody} />
            </div>
          </Spec>
          <Spec name={L.stat} where={`${DS}/molecules/StatTile`}>
            <div className={styles.cardWrap}>
              {reading ? <StatTile
                icon={reading.key} label={reading.label[locale]} value={reading.value} unit={reading.unit}
                range={reading.range} inRangeLabel={t.pages.serre.inRange} outOfRangeLabel={t.pages.serre.outOfRange}
              /> : null}
            </div>
          </Spec>
          <Spec name={L.swatch} where={`${DS}/molecules/Swatch`}>
            <div className={styles.cardWrap}>
              <Swatch id="btn-127-ds-swatch" name={t.pages.brand.swatches.clay.name} role={t.pages.brand.swatches.clay.role}
                hex="#A9553C" copyLabel={t.pages.brand.copyLabel} copiedLabel={t.pages.brand.copied} copyHint={t.pages.brand.copy} />
            </div>
          </Spec>
          <Spec name={L.steps} where={`${DS}/molecules/StepRail`}>
            <StepRail steps={steps} idPrefix="itm-127-ds-step" compact />
          </Spec>
          <Spec name={L.fields} where={`${DS}/molecules/Field`} wide>
            <div className={styles.fields}>
              <TextField id="fld-127-ds-nome" name="ds-nome" label={s.fieldName} span={1} />
              <TextField id="fld-127-ds-email" name="ds-email" label={s.fieldEmail} type="email" span={1} />
              <SelectField id="fld-127-ds-interesse" name="ds-interesse" label={s.fieldInterest} placeholder={s.fieldPlaceholder}
                options={[{ value: "team", label: s.optionTeam }, { value: "progetto", label: s.optionProject }]} />
            </div>
          </Spec>
        </Group>

        <Group id="organismi" title={d.groups.organisms.title} body={d.groups.organisms.body}>
          <ul className={styles.organisms}>
            {(Object.keys(d.organisms) as (keyof typeof d.organisms)[]).map((k) => (
              <li key={k} id={itm(127, "organismo", k.toLowerCase())} className={styles.organism}>
                <code className={styles.name}>{k}</code>
                <p>{d.organisms[k]}</p>
                <code className={styles.where}>{d.changeIn} {DS}/organisms/{k}</code>
              </li>
            ))}
          </ul>
        </Group>
      </Container>
    </section>
  );
}
