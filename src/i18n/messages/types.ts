import type itMessages from "./it.json";

/* The Italian file is the shape. Literal types are widened to string so the
   English file can hold different words while keeping exactly the same keys.
   A missing key is a type error; an extra key is an excess property error.
   That is the locale parity check, enforced by tsc, in one type. */
export type DeepString<T> = T extends string
  ? string
  : { [K in keyof T]: DeepString<T[K]> };

export type Messages = DeepString<typeof itMessages>;
