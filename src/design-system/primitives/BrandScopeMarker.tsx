"use client";
import { createContext, useContext, type ReactNode } from "react";

/* Which brand surface a component is rendering on. The parent brand is the
   default; the two units, Smart Greenspace and Smart Green Terra, are scopes
   set on <html> by their own root layouts or on a band by BrandScope. */
export type BrandUnit = "green" | "greenspace" | "terra";

const Scope = createContext<BrandUnit>("green");

export function BrandScopeMarker({ brand = "greenspace", children }: { brand?: BrandUnit; children: ReactNode }) {
  return <Scope.Provider value={brand}>{children}</Scope.Provider>;
}

export function useBrandScope() {
  return useContext(Scope);
}
