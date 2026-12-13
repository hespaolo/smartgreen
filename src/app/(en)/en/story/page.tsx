import { StoriaView } from "@/views/StoriaView";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("storia", "en");
export default function Page() { return <StoriaView locale="en" />; }
