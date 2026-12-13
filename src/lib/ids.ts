/* Stable element IDs, docs/principi.md §10. The number is the band's position in
   the section 5 table and is an identity, not an index: it does not change
   when bands are reordered. Extended here with eyb/lst/itm, which the original
   scheme lacked and which are the two things most often labelled.

   The return types are template literals so that Band's `sec-${string}` prop
   can only be satisfied by an ID that came through this file. */
const pad = (n: number) => String(n).padStart(2, "0");

export const sec = (n: number, name: string) => `sec-${pad(n)}-${name}` as `sec-${string}`;
export const hdg = (n: number, name: string) => `hdg-${pad(n)}-${name}` as `hdg-${string}`;
export const eyb = (n: number, name: string) => `eyb-${pad(n)}-${name}` as `eyb-${string}`;
export const img = (n: number, name: string) => `img-${pad(n)}-${name}` as `img-${string}`;
export const btn = (n: number, name: string) => `btn-${pad(n)}-${name}` as `btn-${string}`;
export const fig = (n: number, name: string) => `fig-${pad(n)}-${name}` as `fig-${string}`;
export const lst = (n: number, name: string) => `lst-${pad(n)}-${name}` as `lst-${string}`;
export const itm = (n: number, name: string, key: string) =>
  `itm-${pad(n)}-${name}-${key}` as `itm-${string}`;
export const nav = (name: string) => `nav-${name}` as `nav-${string}`;
