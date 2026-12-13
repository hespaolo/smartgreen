"use client";
import { useEffect } from "react";
import { installSmoothWheel } from "@/lib/smoothScroll";

/* Mounts the spring driven wheel scroll once for the whole document. */
export function SmoothScroll() {
  useEffect(() => installSmoothWheel(), []);
  return null;
}
