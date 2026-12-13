import type { ReactNode } from "react";
import { RootShell } from "../RootShell";
export default function ItalianLayout({ children }: { children: ReactNode }) {
  return <RootShell locale="it">{children}</RootShell>;
}
