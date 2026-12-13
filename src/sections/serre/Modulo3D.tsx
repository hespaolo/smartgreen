"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { Loader } from "@/design-system/atoms/Loader/Loader";
import type { Messages } from "@/i18n/locales";
import styles from "./Modulo3D.module.css";

type Copy = Messages["pages"]["serre"]["module3d"];
const MODES = ["esterno", "sezione", "dentro"] as const;

/* Fetches the engine chunk (three r128 and the module). Webpack caches the
   promise, so calling it on hover and again on mount downloads it once. */
export const preloadEngine = () => import("./modulo3d/engine");

/* The 3D module of the Terra 1 greenhouse, filling its parent. The markup is
 * static and owned by React; the engine (modulo3d/engine.ts) drives the
 * canvas, the floating labels and the pressed state of the three zoom levels.
 * Everything else is direct manipulation: drag to turn, right drag or two
 * fingers to move, wheel or pinch to zoom. `back` is the small link to the
 * greenhouse list, set over the top left corner.
 *
 * While it loads, the SmartGreen sketch mark and a bar. The bar follows the
 * real stages: it creeps towards 70% while the chunk downloads (a dynamic
 * import reports no bytes), jumps to 85% when the engine starts building the
 * model, and fills when the first frame is drawn. It is driven on the DOM, not
 * through state, so React does not re-render sixty times a second. */
export function Modulo3D({ copy, back }: { copy: Copy; back?: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let dispose: (() => void) | undefined;
    let cancelled = false, raf = 0, hide = 0;
    const loading = el.querySelector<HTMLElement>("#m3d-loading");
    const bar = el.querySelector<HTMLElement>("#m3d-progress");
    const fill = el.querySelector<HTMLElement>("#m3d-progress-fill");
    const set = (v: number) => {
      if (fill) fill.style.transform = `scaleX(${v})`;
      bar?.setAttribute("aria-valuenow", String(Math.round(v * 100)));
    };
    const probe = document.createElement("canvas");
    if (!(probe.getContext("webgl2") || probe.getContext("webgl"))) {
      if (loading) loading.dataset.state = "error";
      return;
    }
    const t0 = performance.now();
    const creep = () => { set(0.7 * (1 - Math.exp(-(performance.now() - t0) / 1400))); raf = requestAnimationFrame(creep); };
    creep();
    void preloadEngine().then(({ mount }) => {
      cancelAnimationFrame(raf);
      if (cancelled) return;
      set(0.85);
      /* Two frames so the 85% is painted before the build blocks the thread. */
      raf = requestAnimationFrame(() => { raf = requestAnimationFrame(() => {
        if (cancelled) return;
        dispose = mount(el, copy.labels, () => {
          set(1);
          hide = window.setTimeout(() => { if (loading) loading.dataset.state = "done"; }, 250);
        });
      }); });
    });
    return () => { cancelled = true; cancelAnimationFrame(raf); clearTimeout(hide); dispose?.(); };
  }, [copy]);

  const ui = copy.ui;
  return (
    <div ref={root} id="m3d-stage" className={styles.stage}>
      <canvas id="m3d-c" className={styles.canvas} tabIndex={0} aria-label={ui.canvasLabel} />
      <div id="m3d-labels" className={styles.labels} />
      <div id="m3d-loading" className={styles.loading}>
        <Loader size={88} />
        <div
          id="m3d-progress" className={styles.bar} role="progressbar"
          aria-label={ui.loading} aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}
        >
          <i id="m3d-progress-fill" />
        </div>
        <p className={styles.error}>{ui.noWebgl}</p>
      </div>

      {back ? <div className={styles.back}>{back}</div> : null}

      <div id="grp-96-modulo-viste" className={styles.seg} role="group" aria-label={ui.viewsLabel}>
        {MODES.map((m) => (
          <button key={m} id={`m3d-m-${m}`} type="button" data-mode={m} aria-pressed={m === "esterno"} className={styles.tab}>
            {ui.views[m]}
          </button>
        ))}
      </div>
    </div>
  );
}
