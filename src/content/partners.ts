/* Supporters and affiliations.
 *
 * docs/principi.md §6: self-designed sustainability badges are banned, and a
 * partner logo presented as a quality mark falls inside the label definition.
 * Presented as AFFILIATIONS it does not. So `relationship` is required on
 * every entry, and PartnerBand renders it as visible text, never as a seal,
 * ring or badge.
 *
 * No institutional mark, including the Politecnico's, is drawn or
 * approximated here. TODO_CLIENT: the entries flagged `placeholder` hold the
 * marquee's place until the team supplies real names and logo files; a
 * placeholder renders as a neutral tile with its name, never as a mark. */
export type Partner = {
  id: string;
  name: string;
  logo: string;
  href?: string;
  relationship: { it: string; en: string };
  placeholder?: boolean;
};

const placeholder = (n: number): Partner => ({
  id: `partner-${String(n).padStart(2, "0")}`,
  name: `Partner ${String(n).padStart(2, "0")}`,
  logo: "",
  relationship: { it: "collaborazione", en: "collaboration" },
  placeholder: true,
});

export const PARTNERS: Partner[] = [1, 2, 3, 4, 5, 6, 7, 8].map(placeholder);
