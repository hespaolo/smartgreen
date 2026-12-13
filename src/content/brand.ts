/* The facts the brand guidelines page shows, kept out of the locale files
 * because they are the same in every language: hex values, typeface names,
 * file paths. The words around them live in pages.brand.
 *
 * Every hex here mirrors a token in src/styles/tokens/colors.css, where its
 * provenance is recorded. Parent and Space values are measured off the brand
 * book; Terra predates nothing in the book and is measured off
 * design-resources/smartGreenTERRA.png. Change the token and this together. */

export type BrandUnitId = "green" | "greenspace" | "terra";

export type SwatchKey =
  | "ink" | "white" | "paper" | "sky" | "clay"
  | "umber" | "sand"
  | "moss" | "leaf";

export const BRAND_UNITS: { id: BrandUnitId; name: string; mark: string }[] = [
  { id: "green", name: "SmartGreen", mark: "/brand/logo-smartgreen-rounded.svg" },
  { id: "greenspace", name: "SmartGreen Space", mark: "/brand/logo-smartgreenspace-pointy.svg" },
  { id: "terra", name: "SmartGreen Terra", mark: "/brand/logo-smartgreen-rounded.svg" },
];

export const BRAND_COLOURS: { unit: BrandUnitId; swatches: { key: SwatchKey; hex: string }[] }[] = [
  {
    unit: "green",
    swatches: [
      { key: "ink", hex: "#111111" },
      { key: "white", hex: "#FFFFFF" },
      { key: "paper", hex: "#FAF9F6" },
      { key: "sky", hex: "#CBDAE1" },
      { key: "clay", hex: "#A9553C" },
    ],
  },
  {
    unit: "greenspace",
    swatches: [
      { key: "umber", hex: "#35261F" },
      { key: "sand", hex: "#D6BB8F" },
    ],
  },
  {
    unit: "terra",
    swatches: [
      { key: "moss", hex: "#2D331B" },
      { key: "leaf", hex: "#D9EBCE" },
    ],
  },
];

export const BRAND_TYPEFACES = [
  { key: "serif", name: "Noto Serif", family: "var(--font-heading)" },
  { key: "sans", name: "Prompt", family: "var(--font-ui)" },
] as const;
