"use client";
import type { ReactNode } from "react";
import styles from "./Field.module.css";

/* The form primitives, one family. Every control shares the same height,
   the same hairline, the same focus ring and the same label above it, so a
   form reads as one object rather than a stack of widgets.
 *
   Which control for which question:
     Segmented   2 to 4 short, mutually exclusive answers. One track, the
                 chosen segment is filled. Radios underneath, so keyboard
                 and screen readers get the native behaviour.
     RadioList   5 or more answers, or long labels. Two columns on desktop.
     Select      a long ordered list (years) where a track would not fit.
     Text/Area   free text.
     Checkbox    consent. */

export type Option = { value: string; label: string };

const chevron = (
  <svg aria-hidden="true" viewBox="0 0 16 16" className={styles.chevron}>
    <path d="M4 6.5 8 10.5 12 6.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

type Common = {
  id: string; name: string; label: ReactNode; error?: string; hint?: string;
  required?: boolean; span?: 1 | 2;
};

function Shell({ id, label, error, hint, span = 2, children, fieldset }: Common & { children: ReactNode; fieldset?: boolean }) {
  const cls = `${styles.field} ${span === 1 ? styles.half : ""}`;
  const meta = (
    <>
      {hint ? <p id={`${id}-hint`} className={styles.hint}>{hint}</p> : null}
      {error ? <p id={`${id}-err`} className={styles.error} role="alert">{error}</p> : null}
    </>
  );
  if (fieldset) {
    return (
      <fieldset className={cls} aria-describedby={describe(id, hint, error)}>
        <legend className={styles.label}>{label}</legend>
        {children}
        {meta}
      </fieldset>
    );
  }
  return (
    <div className={cls}>
      <label htmlFor={id} className={styles.label}>{label}</label>
      {children}
      {meta}
    </div>
  );
}

function describe(id: string, hint?: string, error?: string) {
  return [hint ? `${id}-hint` : null, error ? `${id}-err` : null].filter(Boolean).join(" ") || undefined;
}

export function TextField(p: Common & { type?: "text" | "email" | "tel" | "url"; autoComplete?: string; multiline?: boolean }) {
  const a11y = { "aria-invalid": p.error ? true : undefined, "aria-describedby": describe(p.id, p.hint, p.error), "aria-required": p.required || undefined };
  return (
    <Shell {...p}>
      {p.multiline
        ? <textarea id={p.id} name={p.name} rows={5} className={`${styles.control} ${styles.area}`} {...a11y} />
        : <input id={p.id} name={p.name} type={p.type ?? "text"} autoComplete={p.autoComplete} className={styles.control} {...a11y} />}
    </Shell>
  );
}

export function SelectField(p: Common & { options: Option[]; placeholder: string }) {
  return (
    <Shell {...p}>
      <span className={styles.selectWrap}>
        <select
          id={p.id} name={p.name} defaultValue="" className={`${styles.control} ${styles.select}`}
          aria-invalid={p.error ? true : undefined} aria-describedby={describe(p.id, p.hint, p.error)} aria-required={p.required || undefined}
        >
          <option value="" disabled>{p.placeholder}</option>
          {p.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        {chevron}
      </span>
    </Shell>
  );
}

/* value and onChange are optional: the control works uncontrolled, and a form
   that needs to react to the choice, to show one more field, passes them. */
export function Segmented(p: Common & { options: Option[]; value?: string; onChange?: (value: string) => void }) {
  return (
    <Shell {...p} fieldset>
      <div className={styles.track} data-invalid={p.error ? true : undefined} style={{ ["--n" as string]: p.options.length }}>
        {p.options.map((o) => (
          <label key={o.value} className={styles.segment}>
            <input
              type="radio"
              name={p.name}
              value={o.value}
              className={styles.segInput}
              {...(p.value === undefined
                ? {}
                : { checked: p.value === o.value, onChange: () => p.onChange?.(o.value) })}
            />
            <span className={styles.segLabel}>{o.label}</span>
          </label>
        ))}
      </div>
    </Shell>
  );
}

export function RadioList(p: Common & { options: Option[] }) {
  return (
    <Shell {...p} fieldset>
      <div className={styles.radios} data-invalid={p.error ? true : undefined}>
        {p.options.map((o) => (
          <label key={o.value} className={styles.radio}>
            <input type="radio" name={p.name} value={o.value} className={styles.radioInput} />
            <span className={styles.dot} aria-hidden="true" />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </Shell>
  );
}

export function CheckboxField({ id, name, label, error }: { id: string; name: string; label: ReactNode; error?: string }) {
  return (
    <div className={styles.field}>
      <label className={styles.check}>
        <input type="checkbox" id={id} name={name} value="si" className={styles.checkInput}
          aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-err` : undefined} />
        <span className={styles.box} aria-hidden="true">
          <svg viewBox="0 0 16 16"><path d="M3.5 8.5 6.5 11.5 12.5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
        <span className={styles.checkLabel}>{label}</span>
      </label>
      {error ? <p id={`${id}-err`} className={styles.error} role="alert">{error}</p> : null}
    </div>
  );
}
