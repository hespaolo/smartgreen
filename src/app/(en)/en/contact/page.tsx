import { ContattiView } from "@/views/ContattiView";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("contatti", "en");
export default function Page() { return <ContattiView locale="en" />; }
