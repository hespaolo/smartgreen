import { Container } from "@/design-system/primitives/Container";
import { Photo } from "@/design-system/atoms/Photo/Photo";
import { HeroVideo } from "@/design-system/atoms/HeroVideo/HeroVideo";
import { Scrim } from "@/design-system/atoms/Scrim/Scrim";
import { Statement } from "@/design-system/atoms/Statement/Statement";
import { RequestForm } from "@/design-system/organisms/RequestForm/RequestForm";
import { Carousel } from "@/design-system/organisms/Carousel/Carousel";
import { ClipCard } from "@/design-system/molecules/ClipCard/ClipCard";
import { MEDIA } from "@/media/manifest.generated";
import { getMessages } from "@/i18n/locales";
import { sec, hdg } from "@/lib/ids";
import type { Locale } from "@/i18n/routes";
import styles from "./UniscitiView.module.css";

/* One page for both ways in. Joining the team and asking for a quote used to
   be two pages with two long forms, which made a reader choose which one they
   belonged on before they had said anything at all. Now the first control of
   a single short form asks that instead, and everything else is the same five
   fields.
 *
   A video opens it, a line says what the page is for, and the form sits in
   the apricot panel, the same clay-050 the band on the homepage uses. */
export function UniscitiView({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const p = t.pages.unisciti;
  const f = p.form;
  const c = p.clips;
  const opt = (o: Record<string, string>) => Object.entries(o).map(([value, label]) => ({ value, label }));
  return (
    <>
      <section id={sec(70, "unisciti")} className={styles.hero}>
        <div className={styles.heroMedia}>
          <Photo id="img-uni-00-hero" alt={p.videoAlt} sizes="100vw" priority />
          <HeroVideo name="unisciti" posterId="img-uni-00-hero" />
          <Scrim opacity={MEDIA["img-uni-00-hero"]?.scrimOpacity ?? 0.6} />
        </div>
        <Container>
          <div className={styles.heroContent}>
            <Statement id={hdg(70, "unisciti")} as="h1" size="lg" tone="paper" onPhoto>
              {p.statement}
            </Statement>
            <p className={styles.heroLead}>{p.lead}</p>
          </div>
        </Container>
      </section>

      {/* What the work looks like before anyone fills in the form: three
          short clips from the team's phones. A row on desktop, a swipe on a
          phone. */}
      <section id={sec(72, "dentro")} className={styles.clips}>
        <Container>
          <h2 id={hdg(72, "dentro")} className={styles.clipsHeading}>{c.heading}</h2>
          <Carousel id="lst-72-dentro" label={c.label} prevLabel={c.prev} nextLabel={c.next} gridOnDesktop>
            <ClipCard id="itm-72-dentro-growbox" clip="montaggio-growbox" posterId="img-uni-10-growbox" alt={c.growbox.alt} kicker={c.growbox.kicker} title={c.growbox.title} body={c.growbox.body} />
            <ClipCard id="itm-72-dentro-teca"    clip="montaggio-teca"    posterId="img-uni-11-teca"    alt={c.teca.alt}    kicker={c.teca.kicker}    title={c.teca.title}    body={c.teca.body} />
            <ClipCard id="itm-72-dentro-lavagna" clip="lavagna"           posterId="img-uni-12-lavagna" alt={c.lavagna.alt} kicker={c.lavagna.kicker} title={c.lavagna.title} body={c.lavagna.body} />
          </Carousel>
        </Container>
      </section>

      <section id={sec(71, "modulo")} className={styles.formSection}>
        <div id="modulo" className={styles.panel}>
          <Container>
            <h2 id={hdg(71, "modulo")} className={styles.heading}>{p.formHeading}</h2>
            <RequestForm
              id="frm-71-modulo"
              endpoint={process.env.NEXT_PUBLIC_FORMSPREE_JOIN}
              subject={f.subject}
              consentLabel={f.consent}
              submitLabel={f.submit}
              strings={t.form}
              choice={{ name: "tipo", initial: "team", param: "t" }}
              fields={[
                { kind: "segmented", name: "tipo", label: f.type, required: true, options: opt(f.typeOptions) },
                { kind: "text", name: "nome", label: f.name, required: true, autoComplete: "name", span: 1 },
                { kind: "text", name: "email", label: f.email, type: "email", required: true, autoComplete: "email", span: 1 },
                /* One field each way, and only the one that was asked for. */
                { kind: "text", name: "corso", label: f.study, required: true, span: 1, showWhen: { field: "tipo", is: "team" } },
                { kind: "text", name: "organizzazione", label: f.org, autoComplete: "organization", span: 1, showWhen: { field: "tipo", is: "progetto" } },
                /* Same field, same name, a different prompt under it. */
                { kind: "textarea", name: "messaggio", label: f.message, required: true, hint: f.messageHintTeam, showWhen: { field: "tipo", is: "team" } },
                { kind: "textarea", name: "messaggio", label: f.message, required: true, hint: f.messageHintProject, showWhen: { field: "tipo", is: "progetto" } },
              ]}
            />
          </Container>
        </div>
      </section>
    </>
  );
}
