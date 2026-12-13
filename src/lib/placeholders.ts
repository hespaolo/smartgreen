/* Copy the team still owes us is written as "TODO_CLIENT: …" in the messages
   and content files. It shows in development and on a feedback tunnel
   (NEXT_PUBLIC_PREVIEW=1), where it tells the team what is missing. On the
   public site it never renders: a visible TODO reads as an abandoned page to
   a visitor and as thin, unfinished content to a search engine. */
export const SHOW_PLACEHOLDERS =
  process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_PREVIEW === "1";

export const isPlaceholder = (text: string) => text.startsWith("TODO_CLIENT");
