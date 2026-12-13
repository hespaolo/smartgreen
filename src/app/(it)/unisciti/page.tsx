import { UniscitiView } from "@/views/UniscitiView";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("unisciti", "it");
export default function Page() { return <UniscitiView locale="it" />; }
