import { HeroBand } from "@/sections/home/HeroBand";
import { PurposeBand } from "@/sections/home/PurposeBand";
import { PillarsBand } from "@/sections/home/PillarsBand";
import { MethodBand } from "@/sections/home/MethodBand";
import { UnitsBand } from "@/sections/home/UnitsBand";
import { PartnersBand } from "@/sections/home/PartnersBand";
import { InvolvedBand } from "@/sections/home/InvolvedBand";
import { PhotoPreload } from "@/design-system/atoms/Photo/Photo";
import { getMessages } from "@/i18n/locales";
import type { Locale } from "@/i18n/routes";

/* Seven bands, few words each, high contrast: the key visual, the purpose,
   five words, the method in four labels, the two units, and the ask.
 *
 * Built but not composed here: 5 (proof), 6 (projects), 7 (story) and 9
 * (where) were cut in September 2026 because the page read as a wall of text,
 * and three of them were still TODO_CLIENT placeholders. Their destinations
 * stay one click away in the nav. 12 (news) waits for real content, since an
 * empty one reads worse than none at all. 11 (partners) runs on placeholder
 * tiles until the logos arrive, see partners.ts. */
export function HomeView({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  return (
    <>
      {/* The only preload on the page. More than one and priority stops meaning anything. */}
      <PhotoPreload id="img-01-hero" sizes="100vw" />
      <HeroBand locale={locale} t={t} />
      <PurposeBand locale={locale} t={t} />
      <PillarsBand locale={locale} t={t} />
      <MethodBand locale={locale} t={t} />
      <UnitsBand locale={locale} t={t} />
      <PartnersBand locale={locale} t={t} />
      <InvolvedBand locale={locale} t={t} />
    </>
  );
}
