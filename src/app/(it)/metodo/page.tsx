import { MetodoView } from "@/views/MetodoView";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("metodo", "it");
export default function Page() { return <MetodoView locale="it" />; }
