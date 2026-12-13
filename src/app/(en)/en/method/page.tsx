import { MetodoView } from "@/views/MetodoView";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("metodo", "en");
export default function Page() { return <MetodoView locale="en" />; }
