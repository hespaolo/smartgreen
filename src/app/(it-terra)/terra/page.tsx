import { TerraView } from "@/views/TerraView";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("terra", "it");
export default function Page() { return <TerraView locale="it" />; }
