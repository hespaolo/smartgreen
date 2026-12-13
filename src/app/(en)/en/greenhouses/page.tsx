import { SerreView } from "@/views/SerreView";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("serre", "en");
export default function Page() { return <SerreView locale="en" />; }
