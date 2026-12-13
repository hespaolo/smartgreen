"use client";
import { useCallback, useLayoutEffect, useState } from "react";
import { cameFromHistory, readState, writeState } from "./scrollMemory";

/* useState that Back remembers.
 *
 * The value is written down for this URL every time it changes, and put back
 * when the reader returns with Back or Forward. Reached with a link, the
 * component starts from `initial` as a new visit should.
 *
 * The first render always uses `initial`, so the server markup and the first
 * client render agree; the remembered value is applied in a layout effect,
 * before the browser paints, so there is no visible flip.
 *
 * `id` must be unique on the page and stable across builds: use the same
 * element ids the rest of the site uses. */
export function useRememberedState<T>(id: string, initial: T): [T, (next: T) => void] {
  const [value, setValue] = useState<T>(initial);

  useLayoutEffect(() => {
    if (!cameFromHistory()) return;
    const saved = readState<T>(id);
    if (saved !== undefined) setValue(saved);
  }, [id]);

  const set = useCallback((next: T) => {
    setValue(next);
    writeState(id, next);
  }, [id]);

  return [value, set];
}

/* Whether a remembered value exists and will be applied, for components that
   would otherwise overwrite it with a default of their own on mount. */
export function hasRememberedState(id: string): boolean {
  return cameFromHistory() && readState(id) !== undefined;
}
