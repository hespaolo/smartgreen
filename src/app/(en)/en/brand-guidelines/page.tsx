import { BrandView } from "@/views/BrandView";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("brand", "en");
export default function Page() { return <BrandView locale="en" />; }
