# Photography

The site is photographed with the team's own pictures: the lab, the grow
tents, the strawberries, the people and the places. They replaced the ten
generated frames of the first build in September 2026.

## Where the images come from

1. **Originals** sit in `design-resources/pics/`. They are not committed.
2. **Catalogue.** `scripts/images/photos.mjs` names every kept frame, gives it a
   brand and a subject, and lists every discarded one with the reason. The
   readable version is `design-resources/photos/CATALOG.md`.
3. **Masters.** `node scripts/images/import-photos.mjs` writes one webp master
   per frame into `design-resources/photos/<name>.webp`:
   - quality 90;
   - long edge at most 2560px;
   - orientation applied;
   - every metadata block removed, GPS included.

   The script fails if an original is neither catalogued nor discarded.
4. **Slots.** `scripts/images/sources.mjs` maps each slot id to a master (the
   `photo` field) and sets:
   - `aspect`, which crops the master to the slot's shape around the focal
     point before anything else;
   - the focal point;
   - the text zones.
5. **Derivatives.** `node scripts/images/build-derivatives.mjs` builds the AVIF
   ladder plus one WebP fallback, measures the scrim and asserts the byte
   budget.

Names read as a shot list: `subject-context-nn` in Italian, for example
`ricercatore-impollina-02` or `fragole-vasca-frutti-03`.

## What is still generated, and why

- **The regolith images**, `img-spa-01-hero` and `img-spa-04-regolite`. There is no Martian regolith simulant in the lab to
  photograph yet. Each one is generated from one of the team's own photos, of
  the same grow tent, the same cabinet or the same trays, so the setting is
  real and only the soil is invented. Their alt text starts with
  "Ricostruzione" / "Reconstruction", and the card caption says "Immagine
  illustrativa" / "Illustrative image".
- **The homepage hero loop.** It is a growth timelapse that ends on the real
  `growbox-piantine-01`. The seedling start frame is an edit of that same photo.
- **`img-08-greenspace`**, the homepage Greenspace band. This is the original
  generated chamber frame, which the team preferred to the regolith version.

The footer discloses all of them.

Models, prompts and credits are in `docs/image-ledger.md`.

## Rules that still hold

- **No added green grading.** The real photos are corrected, never tinted:
  the Commission guidance treats green grading as a potential implicit
  environmental claim. The photos are green because the plants are.
- **Scrim opacity is measured, never chosen.** `scripts/images/measure-scrim.mjs`
  samples each text zone band by band on the cropped frame and solves for the
  smallest opacity that clears the zone's WCAG target. Any frame that would
  need more than 0.75 is rejected and a different photo goes in that slot.
  - This is why the Terra band on the homepage has no eyebrow: no lab frame is
    dark enough to carry 12px type at 4.5:1.
  - A floor of 0.35 applies wherever display type sits on a photograph.
- **Faces are allowed.** The team agreed to show its people. A portrait is
  never captioned with a name the team has not supplied (`src/content/team.ts`
  holds the names), so the headshots `ritratto-team-01` to `-05` are
  catalogued but not yet placed.

## Brand of each frame

- `green` is Smart Green: team, places, lab.
- `terra` is Smart Green Terra: hydroponics and aeroponics.
- `space` is Smart Greenspace: soil, regolith and Astro-Tuber.

The scope in `sources.mjs` also selects the scrim colour, which is the darkest
tone of that brand.
