# SmartGreen

The bilingual site (Italian and English) of SmartGreen, the agritech and vertical farming student team at Politecnico di Torino, with its two units: **SmartGreen Terra** (soil, hydroponic and aeroponic greenhouses) and **SmartGreen Space** (growing plants in Martian regolith).

**Live:** [smartgreen.to](https://www.smartgreen.to)

I designed the brand application and the screens, and built the site.

## How it was made

An AI first workflow. I designed the design core by hand: a small nucleus of tokens (colour, type, spacing, motion) and the first atoms, all traced back to the brand book. Then I implemented it and expanded it with Claude and custom skills into the full system and the whole site, with every new piece checked against that core.

The rules live in code, not in a document someone has to remember. The build refuses to ship when a token drifts from the brand book, when the Italian and English copy fall out of step, when a claim has no stated baseline, or when a page breaks its performance budget. The greenhouse pages add an explorable 3D model, planned in `docs/serre-3d.md`.

## Stack

- Next.js 15 (App Router, static export), React 19, TypeScript
- CSS Modules and hand written custom properties for the tokens
- three.js for the 3D greenhouses
- Playwright and axe for end to end and accessibility tests
- No CMS and no backend: the join form posts to Formspree

## Run it

Node 20 or newer.

```sh
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run check` | types, routes, tokens, claims, IT/EN copy parity |
| `npm run build` | `check`, then the static export in `out/` |
| `npm test` | build, then the end to end tests |

## Where things are

| Folder | What it is |
| --- | --- |
| `src/design-system/` | atoms, molecules, organisms, primitives |
| `src/styles/tokens/` | the tokens, as CSS custom properties |
| `src/i18n/` | every URL (`routes.ts`) and the copy in both languages |
| `src/content/` | projects, milestones, team, partners, greenhouses, claims |
| `scripts/check/` | the checks the build runs |
| `docs/`, `specs/` | principles, decisions, wireframes, token specs (in Italian) |
| `design-resources/` | brand book, logos, open fonts (Noto Serif, Prompt), photo catalogue |

The live design system is the `/linee-guida` page (`/en/brand-guidelines`).

## Notes

- Brand, photos and content belong to SmartGreen and are shared here with the team's permission, to show the work. They are not licensed for reuse.
- Noto Serif and Prompt are released under the SIL Open Font License.
