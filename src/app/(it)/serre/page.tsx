import { SerreView } from "@/views/SerreView";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("serre", "it");
export default function Page() { return <SerreView locale="it" />; }
