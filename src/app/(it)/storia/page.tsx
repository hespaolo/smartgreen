import { StoriaView } from "@/views/StoriaView";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("storia", "it");
export default function Page() { return <StoriaView locale="it" />; }
