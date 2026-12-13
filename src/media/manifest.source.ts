/* SUPERSEDED. This was the registry for the first ten generated frames and is
   kept only for the prompts it records. The live registry is
   scripts/images/sources.mjs, and most slots now use the team's own
   photographs (scripts/images/photos.mjs). Nothing imports this file. */

/* One entry per photographic slot. focal drives object-position so a
   responsive crop keeps its subject. textZone is the region the display type
   lands in; scripts/images/measure-scrim.mjs samples that region's worst-case
   luminance and solves for the scrim opacity that clears minContrastTarget.

   minContrastTarget is 4.5 wherever an eyebrow sits on the image. The eyebrow
   is 12px, tracked and uppercase, and docs/principi.md §8 names it the strictest
   ratio on the weakest ground. It is tested first, not last. */

export type MediaSource = {
  id: string;
  prompt: string;
  aspect: "3:2";
  focal: { x: number; y: number };
  textZone: { x: number; y: number; w: number; h: number } | null;
  minContrastTarget: 3 | 4.5;
  scope: "green" | "greenspace";
};

export const MEDIA_SOURCES: MediaSource[] = [
  {
    id: "img-01-hero",
    prompt:
      "Interior of a vertical farming rack system, stacked growing channels receding into depth, LED grow bars washing the shelves, one person in work clothes at mid depth with their back to camera",
    aspect: "3:2",
    focal: { x: 0.42, y: 0.38 },
    textZone: { x: 0.05, y: 0.55, w: 0.55, h: 0.38 },
    minContrastTarget: 4.5,
    scope: "green",
  },
  {
    id: "img-04-method",
    prompt:
      "Macro detail of pale plant roots suspended in a growing channel, a thin sensor cable and probe tip entering the frame, water film on the channel wall",
    aspect: "3:2",
    focal: { x: 0.5, y: 0.45 },
    textZone: null,
    minContrastTarget: 3,
    scope: "green",
  },
  {
    id: "img-08-greenspace",
    prompt:
      "Sealed growth chamber seen through thick glass, one hard light source from the upper left, condensation on the inner pane, instrumentation panel dark at the edge of frame",
    aspect: "3:2",
    focal: { x: 0.55, y: 0.4 },
    textZone: { x: 0.05, y: 0.55, w: 0.5, h: 0.36 },
    minContrastTarget: 4.5,
    scope: "greenspace",
  },
  {
    id: "img-09-where",
    prompt:
      "Wide interior of a university engineering lab in daylight, workbenches, a partly built frame structure, nobody in frame",
    aspect: "3:2",
    focal: { x: 0.5, y: 0.5 },
    textZone: null,
    minContrastTarget: 3,
    scope: "green",
  },
  {
    id: "img-chi-01-hero",
    prompt:
      "Two pairs of hands over a workbench assembling an aluminium growing frame, hand tools and fasteners on the bench, no faces in frame",
    aspect: "3:2",
    focal: { x: 0.48, y: 0.5 },
    textZone: { x: 0.05, y: 0.58, w: 0.5, h: 0.34 },
    minContrastTarget: 4.5,
    scope: "green",
  },
  {
    id: "img-pro-01-hero",
    prompt:
      "A partly assembled vertical growing tower standing in a workshop, cabling loose at the base, tools on the floor beside it",
    aspect: "3:2",
    focal: { x: 0.45, y: 0.42 },
    textZone: { x: 0.05, y: 0.58, w: 0.5, h: 0.34 },
    minContrastTarget: 4.5,
    scope: "green",
  },
  {
    id: "img-sto-01-hero",
    prompt:
      "A workbench from directly above, older hand tools, a notebook open with technical sketches, fasteners in a tray",
    aspect: "3:2",
    focal: { x: 0.5, y: 0.5 },
    textZone: { x: 0.05, y: 0.58, w: 0.5, h: 0.34 },
    minContrastTarget: 4.5,
    scope: "green",
  },
  {
    id: "img-spa-01-hero",
    prompt:
      "A closed loop life support rig, stainless tubing and filter canisters mounted on a frame, single cold light source, deep shadow around it",
    aspect: "3:2",
    focal: { x: 0.52, y: 0.42 },
    textZone: { x: 0.05, y: 0.56, w: 0.52, h: 0.36 },
    minContrastTarget: 4.5,
    scope: "greenspace",
  },
  {
    id: "img-uni-01-hero",
    prompt:
      "Over the shoulder view of students working at a bench on an electronics board, screens showing sensor traces, no faces in frame",
    aspect: "3:2",
    focal: { x: 0.5, y: 0.45 },
    textZone: { x: 0.05, y: 0.58, w: 0.5, h: 0.34 },
    minContrastTarget: 4.5,
    scope: "green",
  },
  {
    id: "img-met-01",
    prompt:
      "Detail of a water line, inline filter housing and a pressure gauge on a growing system, droplets on the fitting",
    aspect: "3:2",
    focal: { x: 0.5, y: 0.5 },
    textZone: null,
    minContrastTarget: 3,
    scope: "green",
  },
];

/* Applied to every prompt. Derived from docs/principi.md §5 as corrected by
   the brand book: the scrim runs bottom up and the display type sits bottom
   left, so the QUIET part of the frame is the lower third, not the upper.
   The negative list keeps leaf and water-drop symbolism and green grading out,
   because docs/principi.md §6 treats those as potential implicit claims. */
export const PROMPT_PREAMBLE =
  "Documentary photograph, available light, 35mm, shallow depth kept natural. Cool low saturation grade, warm skin tone as the only saturated element. Visible fine film grain. Detail and subject sit in the upper two thirds; the lower third is quiet, even and low contrast, reserved for white display type.";

export const PROMPT_NEGATIVE =
  "no text, no signage, no logos, no watermarks, no leaf symbols, no water droplet symbols, no green colour grading, no lens flare, no smiling stock models, no identifiable faces, no illustration, no 3d render";
