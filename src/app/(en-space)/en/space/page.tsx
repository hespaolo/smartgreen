import { SpazioView } from "@/views/SpazioView";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("spazio", "en");
export default function Page() { return <SpazioView locale="en" />; }
