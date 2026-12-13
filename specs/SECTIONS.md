# Sections

IDs follow the docs/principi.md §10 scheme. The number is the band's position in
the section 5 table and is an identity, not an index: it does not change when
bands are reordered. All IDs are generated through `src/lib/ids.ts`, whose
return types are template literals so `Band` can only accept one that came
from there.

## Homepage

| # | ID | Layout family | Ground | Links to | Eyebrow | Image |
|---|---|---|---|---|---|---|
| 1 | `sec-01-hero` | full bleed photo, statement bottom left | photo | /chi-siamo | no | `img-01-hero`, priority |
| 2 | `sec-02-purpose` | colour statement band, type only | sky-300 | none | no | none |
| 3 | `sec-03-pillars` | five principles in a staircase indent | paper | /chi-siamo | no | none |
| 4 | `sec-04-method` | photo bleeding left, numbered rail right | paper + photo | /progetti and /metodo | yes | `img-04-method` |
| 5 | `sec-05-proof` | asymmetric block, basis in the same block | paper | /metodo#acqua | no | none |
| 6 | `sec-06-projects` | photo index on staggered baselines | paper | /progetti | no | per project |
| 7 | `sec-07-storia` | horizontal hairline axis, dated stops | quiet | /storia | no | none |
| 8 | `sec-08-greenspace` | inverted band, hard edges, pointy lockup | space-900 | /spazio | yes | `img-08-greenspace` |
| 9 | `sec-09-where` | text left, photo right | paper | /contatti | no | `img-09-where` |
| 10 | `sec-10-involved` | two tracks split by a vertical hairline | paper | /unisciti#team, #sostieni | no | none |
| f | `sec-footer` | editorial hairline footer, full nav repeat | ink | all | no | none |

Bands 11 (partners) and 12 (news) are built as components but not composed:
there is no partner list and no maintained feed, and docs/principi.md §11 is explicit
that a stale or empty one reads worse than none.

**Two eyebrows across ten bands.** The anti templating ceiling is one per three
sections, so the budget is four. See `docs/decisions.md` ADR-005 for why the
hero lost its own.

**Eleven distinct layout families across ten bands and the footer.** No family
repeats, and no two consecutive bands share a photo plus text split.

**One CTA per band, each to a different destination.** `Band` takes `cta` as a
single object rather than an array, so a second CTA is a type error. Band 4 is
the one exception and carries two, because they point at genuinely different
places. Bands 10's two links share a route but land on different anchors,
which is one intent expressed twice rather than two competing asks.

## Routes

| Route | View | Sections |
|---|---|---|
| `/` `/en` | `HomeView` | the ten bands above |
| `/chi-siamo` `/en/about` | `ChiSiamoView` | `sec-20` hero, `sec-21` vision and mission, `sec-22` team, `sec-23` affiliation |
| `/progetti` `/en/projects` | `ProgettiView` | `sec-40` hero, `sec-41` method rail, `sec-42` index |
| `/storia` `/en/story` | `StoriaView` | `sec-50` hero, `sec-51` vertical hairline spine |
| `/spazio` `/en/space` | `SpazioView` | whole page in `BrandScope`. `sec-60` hero, `sec-61` why, `sec-62` work |
| `/unisciti` `/en/join` | `UniscitiView` | `sec-70` hero, `#team`, `#sostieni` |
| `/contatti` `/en/contact` | `ContattiView` | `sec-80` hero, `sec-81` details and photo |
| `/metodo` `/en/method` | `MetodoView` | `sec-30` hero, `sec-31` photo, `#acqua`, `sec-33` the withheld figure |

`/news` is not built.

## Copy

Italian is the source. Canonical strings from docs/principi.md §4 are used
verbatim and stay Italian in both locales until the client signs off a
translation. No em dashes, no hyphens as punctuation, no second person, no
exclamation marks, no emoji. Headlines draw on both columns of the brand's
semantic field, which is also the safer register under the green claims
directive's Recital 9 list.

Every string the team still has to supply is marked `TODO_CLIENT` in the locale
file and renders as a visible, labelled empty state rather than as invented
content. Nothing on this site is a placeholder pretending to be real: no team
names, no project list, no milestone dates, no partner logos, no figures.
