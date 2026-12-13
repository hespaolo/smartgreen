import { ProgettiView } from "@/views/ProgettiView";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("progetti", "en");
export default function Page() { return <ProgettiView locale="en" />; }
