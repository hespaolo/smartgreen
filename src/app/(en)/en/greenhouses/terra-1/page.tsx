import { SerraView } from "@/views/SerraView";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("serraTerra1", "en");
export default function Page() { return <SerraView locale="en" id="terra-1" />; }
