import type { ReactNode } from "react";
import { RootShell } from "../RootShell";
export default function EnglishSpaceLayout({ children }: { children: ReactNode }) {
  return <RootShell locale="en" brand="greenspace">{children}</RootShell>;
}
