import { TerraView } from "@/views/TerraView";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("terra", "en");
export default function Page() { return <TerraView locale="en" />; }
