import { ProgettiView } from "@/views/ProgettiView";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("progetti", "it");
export default function Page() { return <ProgettiView locale="it" />; }
