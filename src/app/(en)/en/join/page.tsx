import { UniscitiView } from "@/views/UniscitiView";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("unisciti", "en");
export default function Page() { return <UniscitiView locale="en" />; }
