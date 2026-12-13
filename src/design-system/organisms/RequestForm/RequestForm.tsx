"use client";
import { useEffect, useState, type FormEvent } from "react";
import { Loader } from "@/design-system/atoms/Loader/Loader";
import { useRememberedState, hasRememberedState } from "@/lib/useRememberedState";
import { Arrow } from "@/design-system/atoms/Arrow/Arrow";
import { buttonClass } from "@/design-system/atoms/Button/Button";
import { TextField, SelectField, Segmented, RadioList, CheckboxField, type Option } from "@/design-system/molecules/Field/Field";
import styles from "./RequestForm.module.css";

/* One form organism for every request on the site: the single form on
   /unisciti, which covers both joining the team and asking for a quote. Submissions go to Formspree,
   which emails them to the team, so the site stays a static build. The
   endpoint id comes from a NEXT_PUBLIC_FORMSPREE_* variable; until it is set
   the form renders, validates, and says plainly that sending is not switched
   on yet.
 *
   The form is a two column grid. A field spans both columns unless it says
   otherwise; short paired fields (name and email, org and phone) take one.
   Validation is our own so every message is in the page's language, sits
   under its field, and is announced. */

export type Field =
  | { kind: "text"; name: string; label: string; type?: "text" | "email" | "tel" | "url"; required?: boolean; autoComplete?: string; hint?: string; span?: 1 | 2 }
  | { kind: "textarea"; name: string; label: string; required?: boolean; hint?: string }
  | { kind: "select"; name: string; label: string; options: Option[]; required?: boolean; span?: 1 | 2 }
  | { kind: "segmented"; name: string; label: string; options: Option[]; required?: boolean }
  | { kind: "radio"; name: string; label: string; options: Option[]; required?: boolean };

/* A field can wait for a choice: `showWhen` names a segmented field and the
   value that brings this one into the form. Hidden fields are not rendered
   and are not validated, so an answer the reader never saw can never block
   the send. */
export type ConditionalField = Field & { showWhen?: { field: string; is: string } };

export type FormStrings = {
  required: string; invalidEmail: string; optional: string; choose: string;
  sending: string; sentTitle: string; sentBody: string; error: string; notConfigured: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function RequestForm({
  id, endpoint, subject, fields, consentLabel, submitLabel, strings, choice: initialChoice,
}: {
  id: `frm-${string}`; endpoint?: string; subject: string; fields: ConditionalField[];
  consentLabel: string; submitLabel: string; strings: FormStrings;
  /* The segmented field that other fields can depend on, and what it starts on.
     `param` names a query parameter that preselects it, so "Chiedi un
     preventivo" can land on the quote side, e.g. ?t=progetto. */
  choice?: { name: string; initial: string; param?: string };
}) {
  /* Back returns to the side the reader had chosen. */
  const [choice, setChoice] = useRememberedState(`${id}-choice`, initialChoice?.initial ?? "");

  /* The build is static, so the query is read on the client: on arrival, and
     again when a link on this same page changes it. Only a value the field
     actually offers is taken. */
  const param = initialChoice?.param;
  const choiceName = initialChoice?.name;
  useEffect(() => {
    if (!param) return;
    const field = fields.find((f) => f.kind === "segmented" && f.name === choiceName);
    const allowed = field && "options" in field ? field.options.map((o) => o.value) : [];
    const read = () => {
      const v = new URLSearchParams(window.location.search).get(param);
      if (v && allowed.includes(v)) setChoice(v);
    };
    /* After Back, what the reader picked wins over the link's preset. */
    if (!hasRememberedState(`${id}-choice`)) read();
    window.addEventListener("sg:urlchange", read);
    window.addEventListener("popstate", read);
    return () => {
      window.removeEventListener("sg:urlchange", read);
      window.removeEventListener("popstate", read);
    };
    /* Deliberately not keyed on `fields`: it is a fresh array on every render,
       and re-running would snap the choice back to the query each time the
       reader changed it by hand. The field list is static for a form. */
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [param, choiceName]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const fid = (name: string) => `${id.replace("frm-", "fld-")}-${name}`;

  const visible = fields.filter(
    (f) => !f.showWhen || (f.showWhen.field === initialChoice?.name && f.showWhen.is === choice),
  );

  function validate(data: FormData) {
    const next: Record<string, string> = {};
    for (const f of visible) {
      const v = String(data.get(f.name) ?? "").trim();
      if (f.required && !v) next[f.name] = strings.required;
      else if (f.kind === "text" && f.type === "email" && v && !EMAIL.test(v)) next[f.name] = strings.invalidEmail;
    }
    if (!data.get("consenso")) next.consenso = strings.required;
    return next;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const next = validate(data);
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) { form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(); return; }
    if (!endpoint) { setState("error"); return; }
    setState("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${endpoint}`, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(String(res.status));
      setState("sent");
      form.reset();
    } catch { setState("error"); }
  }

  if (state === "sent") {
    return (
      <div id={`${id}-sent`} className={styles.sent} role="status">
        <h3 className={styles.sentTitle}>{strings.sentTitle}</h3>
        <p>{strings.sentBody}</p>
      </div>
    );
  }

  const label = (f: { label: string; required?: boolean }) => (
    <>{f.label}{f.required ? null : <span className={styles.optional}> ({strings.optional})</span>}</>
  );

  return (
    <form id={id} className={styles.root} onSubmit={onSubmit} noValidate>
      <input type="hidden" name="_subject" value={subject} />
      {/* Honeypot. Humans never see it; Formspree drops any submission that fills it. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className={styles.trap} aria-hidden="true" />

      <div className={styles.grid}>
        {visible.map((f) => {
          const common = { id: fid(f.name), name: f.name, label: label(f), error: errors[f.name], required: f.required };
          switch (f.kind) {
            case "text": return <TextField key={f.name} {...common} type={f.type} autoComplete={f.autoComplete} hint={f.hint} span={f.span ?? 2} />;
            case "textarea": return <TextField key={f.name} {...common} multiline hint={f.hint} />;
            case "select": return <SelectField key={f.name} {...common} options={f.options} placeholder={strings.choose} span={f.span ?? 2} />;
            case "segmented": return (
              <Segmented
                key={f.name}
                {...common}
                options={f.options}
                {...(initialChoice?.name === f.name ? { value: choice, onChange: setChoice } : {})}
              />
            );
            case "radio": return <RadioList key={f.name} {...common} options={f.options} />;
          }
        })}
        <CheckboxField id={fid("consenso")} name="consenso" label={consentLabel} error={errors.consenso} />
      </div>

      <div className={styles.actions}>
        <button type="submit" id={`${id.replace("frm-", "btn-")}-invia`} className={buttonClass("primary", { large: true })} disabled={state === "sending"}>
          <span>{state === "sending" ? strings.sending : submitLabel}</span>
          {/* A slow send swaps the arrow for the sketch mark after a beat. */}
          {state === "sending" ? <Loader size={18} delay={600} /> : <Arrow />}
        </button>
        <p className={styles.status} role="status" aria-live="polite">
          {state === "error" ? (endpoint ? strings.error : strings.notConfigured) : null}
        </p>
      </div>
    </form>
  );
}
