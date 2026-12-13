import type { ReactNode } from "react";
import { RootShell } from "../RootShell";
export default function EnglishTerraLayout({ children }: { children: ReactNode }) {
  return <RootShell locale="en" brand="terra">{children}</RootShell>;
}
