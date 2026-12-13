import type { ReactNode } from "react";
import { BrandScopeMarker, type BrandUnit } from "./BrandScopeMarker";

/* A unit is a scope, not a second palette. Everything inside re-reads the
   same semantic aliases against the unit's ramp, and no component branches
   on it. */
export function BrandScope({
  brand = "greenspace", children, className,
}: { brand?: Exclude<BrandUnit, "green">; children: ReactNode; className?: string }) {
  return (
    <BrandScopeMarker brand={brand}>
      <div data-brand={brand} className={className}>{children}</div>
    </BrandScopeMarker>
  );
}
