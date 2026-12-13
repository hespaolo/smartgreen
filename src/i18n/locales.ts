import it from "./messages/it.json";
import en from "./messages/en.json";
import type { Messages } from "./messages/types";
import type { Locale } from "./routes";

/* All the copy lives in one JSON file per language, messages/it.json and
   messages/en.json. Italian is the source language: its shape is the type
   every other locale has to satisfy, so a missing or extra key is a type
   error rather than a runtime blank. */
const MESSAGES: Record<Locale, Messages> = { it, en };

export function getMessages(locale: Locale): Messages {
  return MESSAGES[locale];
}
export type { Messages };
