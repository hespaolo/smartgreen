import { SpazioView } from "@/views/SpazioView";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("spazio", "it");
export default function Page() { return <SpazioView locale="it" />; }
