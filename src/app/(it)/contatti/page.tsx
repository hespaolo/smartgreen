import { ContattiView } from "@/views/ContattiView";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("contatti", "it");
export default function Page() { return <ContattiView locale="it" />; }
