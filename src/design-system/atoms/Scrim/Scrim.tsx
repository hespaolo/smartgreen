/* The only gradient in this brand. Opacity is the value measured off this
   specific image at its lowest contrast region, not a guess.
   from says which edge the dark end sits on: the text's edge. "top" is the
   same gradient mirrored, and build-derivatives measures it mirrored too. */
export function Scrim({ opacity, from = "bottom" }: { opacity: number; from?: "bottom" | "top" }) {
  return (
    <div
      aria-hidden="true"
      className={from === "top" ? "sg-scrim sg-scrim-top" : "sg-scrim"}
      style={{ ["--scrim-alpha" as string]: opacity }}
    />
  );
}
