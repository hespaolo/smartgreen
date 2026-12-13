import type { ReactNode } from "react";
import { RootShell } from "../RootShell";
/* Italian, Smart Greenspace. Its own root layout because <html data-brand>
   has to differ, and a nested layout cannot reach the document element. */
export default function ItalianSpaceLayout({ children }: { children: ReactNode }) {
  return <RootShell locale="it" brand="greenspace">{children}</RootShell>;
}
