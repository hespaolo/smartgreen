import type { MediaId } from "@/media/manifest.generated";
import type { RouteId } from "@/i18n/routes";

/* The greenhouses a visitor can open in 3D, each with its own page. Only
   real ones: a greenhouse is added here when its model exists. Names are in
   the messages, under pages.serre.greenhouses. */
export const SERRE = [
  { id: "terra-1", route: "serraTerra1", photo: "img-ter-01-hero" },
] as const satisfies readonly { id: string; route: RouteId; photo: MediaId }[];

export type SerraId = (typeof SERRE)[number]["id"];
