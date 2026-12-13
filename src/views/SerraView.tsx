import Link from "next/link";
import { Modulo3D } from "@/sections/serre/Modulo3D";
import { getMessages } from "@/i18n/locales";
import { href, type Locale } from "@/i18n/routes";
import type { SerraId } from "@/content/serre";
import { sec, hdg, btn } from "@/lib/ids";
import styles from "./SerraView.module.css";

const arrow = (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
    <path d="M19 12H5M11 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* One greenhouse, its 3D model filling the screen under the header. No
   footer (base.css hides it on this page), the zoom levels and the way back
   float over the model. */
export function SerraView({ locale, id }: { locale: Locale; id: SerraId }) {
  const p = getMessages(locale).pages.serre;
  return (
    <section id={sec(96, "serra")} className={styles.full} aria-labelledby={hdg(96, "serra")}>
      <h1 id={hdg(96, "serra")} className="sg-visually-hidden">{p.greenhouses[id]}</h1>
      <Modulo3D
        copy={p.module3d}
        back={
          <Link id={btn(96, "serre")} href={href("serre", locale)} className={styles.back}>
            {arrow}<span>{p.back}</span>
          </Link>
        }
      />
    </section>
  );
}
