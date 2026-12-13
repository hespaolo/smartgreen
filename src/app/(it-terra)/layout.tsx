import type { ReactNode } from "react";
import { RootShell } from "../RootShell";
/* Italian, Smart Green Terra. Its own root layout for the same reason as the
   Greenspace one: <html data-brand> has to differ. */
export default function ItalianTerraLayout({ children }: { children: ReactNode }) {
  return <RootShell locale="it" brand="terra">{children}</RootShell>;
}
