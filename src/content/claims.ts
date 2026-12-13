/* Every quantified claim on the site, with its basis.
 *
 * docs/principi.md §6: a claim is not "generic" only if its specification is given
 * in clear and prominent terms ON THE SAME MEDIUM. Substantiation sits in the
 * same visual block as the claim, never behind a link. The method page is the
 * extra detail, not the compliance mechanism.
 *
 * A claim with status "pending-baseline" must not be rendered anywhere.
 * scripts/check/claims.mjs enforces that. */

export type Claim = {
  id: string;
  value: string;
  unit: string;
  label: { it: string; en: string };
  /* Required for a comparative. "90% less" than WHAT. */
  basis: { it: string; en: string } | null;
  method: string;
  source: string;
  updated: string;
  status: "published" | "pending-baseline";
};

export const CLAIMS: Claim[] = [
  {
    id: "fig-05-water",
    value: "90",
    unit: "%",
    label: {
      it: "in meno di acqua consumata dalle nostre vertical farm",
      en: "less water used by our vertical farms",
    },
    /* Unknown. The brand book states the figure and names no baseline.
       Until the team answers "compared to what", this claim cannot ship. */
    basis: null,
    method: "acqua",
    source: "Brand book Smart Green",
    updated: "2026-09",
    status: "pending-baseline",
  },
];

export const PUBLISHED_CLAIMS = CLAIMS.filter((c) => c.status === "published");
