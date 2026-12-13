# Tokens

Provenance is marked on every value, the way docs/principi.md §1 does it, so
the client can see what still needs sign off.

- **BOOK** measured off `design-resources/Brand Book - Smart Green.pdf`
- **DERIVED** interpolated between measured stops
- **UNLIT** present in the file, referenced by nothing, awaiting sign off

## Colour

| Ramp | Provenance | Notes |
|---|---|---|
| `--ink-900/800` | **BOOK** p.12, and the fill declared inside both logo SVGs | `#111111`, `#1e1e1e` |
| `--ink-600` to `--ink-100` | DERIVED | pulled slightly cool so they sit on the book's blue grey grounds |
| `--sky-200/300/400` | **BOOK** p.22 | `#cbdae1`, `#bdc6cd`, `#b1bdc5`. The book's dominant page ground |
| `--sky-050/100/600/800` | DERIVED | extended from the measured stops |
| `--paper-000` | **BOOK** p.12 | `#ffffff` |
| `--paper-050/100/200` | DERIVED | warm off whites for the paper bands |
| `--space-700/500` | **BOOK** p.11 | `#35261f`, `#4b4239`, the Greenspace ground |
| `--sand-500` | **BOOK** p.11 | `#d6bb8f`, the "space" wordmark |
| `--space-900/800`, `--sand-300/700` | DERIVED | extended from the measured stops |
| `--clay-*` | **BOOK** | the recurring cut out warm skin hand, p.8 and p.19 |
| `--green-*` | **UNLIT** | there is no green in the brand book. See `docs/decisions.md` ADR-001 |

Product code writes semantic aliases only. `[data-brand="greenspace"]`
redefines all 35 of them, and `scripts/check/tokens-parity.mjs` fails the build
if it misses one.

## Type

**BOOK** p.14: "NOTO SERIF - REGULAR / Testo per i titoli", body and labels in
Prompt. Noto Serif is pinned to weight 400 because display type in this brand
is never bold. Prompt carries 400 and 500. Both self hosted at build by
`next/font`, so no request reaches Google.

Hard rules, from docs/principi.md §3: body copy is never serif, statements
are never sans, display type is never bold and never uppercase, and the
statement measure is capped at 18ch so lines stack two or three deep.

## Everything else

Spacing, radius, elevation and motion are docs/principi.md §3 verbatim. The
only addition is `--reveal-distance` and `--reveal-stagger`, which are the
12 to 16px upward translate and 60ms stagger that section 3 specifies in prose.
Every duration token, including those two, goes to zero under
`prefers-reduced-motion: reduce`.
