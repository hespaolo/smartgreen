import { Band } from "@/design-system/organisms/Band/Band";
import { Carousel } from "@/design-system/organisms/Carousel/Carousel";
import { MediaCard } from "@/design-system/molecules/MediaCard/MediaCard";
import { sec, hdg, itm } from "@/lib/ids";
import type { MediaId } from "@/media/manifest.generated";
import type { Locale } from "@/i18n/routes";
import type { Messages } from "@/i18n/locales";
import styles from "./PillarsBand.module.css";

/* Band 3. The five values as a horizontal carousel on the ink ground: one
   photograph from the lab or the fields per value, the word, and one line
   under it. */
const ORDER = [
  { key: "vivibilita", image: "img-val-01-vivibilita" },
  { key: "resilienza", image: "img-val-02-resilienza" },
  { key: "foodSecurity", image: "img-val-03-food-security" },
  { key: "natura", image: "img-val-04-natura" },
  { key: "tecnologia", image: "img-val-05-tecnologia" },
] as const satisfies readonly { key: string; image: MediaId }[];

export function PillarsBand({ locale, t }: { locale: Locale; t: Messages }) {
  const p = t.sec_03_pillars;
  return (
    <Band
      id={sec(3, "pillars")}
      ground="paper"
      locale={locale}
      className={styles.root}
      heading={<h2 id={hdg(3, "pillars")} className={styles.heading}>{p.heading}</h2>}
      cta={{ routeId: "storia", label: t.nav.storia, id: "btn-03-chi-siamo" }}
    >
      <Carousel id="lst-03-pillars" label={p.carouselLabel} prevLabel={p.prev} nextLabel={p.next} gridOnDesktop>
        {ORDER.map(({ key, image }, i) => (
          <MediaCard
            key={key}
            id={itm(3, "pillars", key)}
            imageId={image}
            alt={p.items[key].body}
            title={p.items[key].name}
            body={p.items[key].body}
          />
        ))}
      </Carousel>
    </Band>
  );
}
