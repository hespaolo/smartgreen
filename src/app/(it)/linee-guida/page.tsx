import { BrandView } from "@/views/BrandView";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("brand", "it");
export default function Page() { return <BrandView locale="it" />; }
