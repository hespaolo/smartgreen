/* Where the reader was on each page, and what they had picked there, so Back
 * puts everything back as they left it.
 *
 * Three things are remembered per URL, in sessionStorage so they survive a
 * full document load (moving between the green site and Terra or Spazio is
 * one) and die with the tab:
 *   y       the page's own scroll position
 *   x       the position of every inner scroller that opts in with
 *           data-remember-scroll and a stable id: the carousels, the
 *           activity wall, anything that scrolls sideways
 *   state   small pieces of component state kept through
 *           useRememberedState: the unit picked on /serre, a table toggle,
 *           the side of the request form
 *
 * All of it is restored ONLY on Back and Forward. Following a link opens the
 * page fresh, at the top and in its default state, as a new visit should.
 *
 * ScrollReset takes restoration away from the browser (a reload opens at the
 * top), and the app router does not restore on history moves either, so this
 * does it by hand. The hard part is not writing the numbers down, it is not
 * writing the WRONG ones: during a navigation the address bar and the page
 * on screen disagree for a moment, so recording freezes from the moment a
 * navigation starts until the arriving page has settled. */

type Entry = { y: number; x?: Record<string, number>; state?: Record<string, unknown> };

const KEY = "sg-scroll-memory";
const MAX_ENTRIES = 50;
export const REMEMBER_SCROLL = "data-remember-scroll";

let frozen = false;
let pending: Entry | null = null;
let raf = 0;
let saveRaf = 0;
/* The path on screen, so a Back that stays on the same page (a #section)
   is told apart from one that changes page. */
let shownPath = "";
/* How the page on screen was reached. Decides whether remembered component
   state applies: only after Back or Forward. */
let arrival: "history" | "link" | null = null;

function urlKey() {
  return window.location.pathname + window.location.search;
}

function readAll(): Record<string, Entry> {
  try {
    const raw = JSON.parse(sessionStorage.getItem(KEY) ?? "{}") as Record<string, Entry | number>;
    const out: Record<string, Entry> = {};
    for (const [k, v] of Object.entries(raw)) out[k] = typeof v === "number" ? { y: v } : v;
    return out;
  } catch {
    return {};
  }
}

function writeAll(map: Record<string, Entry>) {
  try {
    const keys = Object.keys(map);
    if (keys.length > MAX_ENTRIES) delete map[keys[0]!];
    sessionStorage.setItem(KEY, JSON.stringify(map));
  } catch { /* private mode: no memory, pages open at the top */ }
}

function update(fn: (e: Entry) => Entry) {
  const map = readAll();
  const key = urlKey();
  const next = fn(map[key] ?? { y: 0 });
  delete map[key];
  map[key] = next;
  writeAll(map);
}

function remembered(): Element[] {
  return Array.from(document.querySelectorAll(`[${REMEMBER_SCROLL}][id]`));
}

function save() {
  if (frozen) return;
  const x: Record<string, number> = {};
  for (const el of remembered()) {
    if (el.scrollLeft > 0) x[el.id] = Math.round(el.scrollLeft);
  }
  update((e) => ({ ...e, y: Math.round(window.scrollY), x }));
}

/* A link was followed: write down where we are, then stop listening until
   the next page has arrived. */
export function rememberAndFreeze() {
  save();
  frozen = true;
  arrival = "link";
}

/* Called once the arriving page is on screen. After Back or Forward, carry
   the reader to where they left it; after a link, start recording again. */
export function settleAfterNavigation() {
  shownPath = window.location.pathname;
  cancelAnimationFrame(raf);
  const target = pending;
  pending = null;
  /* 0 is a real position, not "nothing saved": the router does not scroll on
     history moves, so without this the arriving page would inherit the
     height of the one we left. */
  if (target !== null) { hold(target); return; }
  /* A link: a new visit. Forget what an older visit to this URL left
     behind, then give the router a frame to do its own jump to the top. */
  startFresh();
  raf = requestAnimationFrame(() => requestAnimationFrame(() => { frozen = false; }));
}

function startFresh() {
  update(() => ({ y: 0 }));
}

/* The page may still be growing when we arrive (images settling, a band
   laying itself out), so positions are re-applied for a short while rather
   than once. The reader's own scroll or touch ends it immediately. */
function hold(target: Entry) {
  frozen = true;
  /* Long enough for a phone to finish laying out images below the fold. */
  const deadline = performance.now() + 1800;
  let stop = false;
  const release = () => { stop = true; };
  window.addEventListener("wheel", release, { passive: true, once: true });
  window.addEventListener("touchstart", release, { passive: true, once: true });
  const finish = () => {
    window.removeEventListener("wheel", release);
    window.removeEventListener("touchstart", release);
    frozen = false;
  };
  const tick = () => {
    if (stop) { finish(); return; }
    if (Math.abs(window.scrollY - target.y) > 1) window.scrollTo(0, target.y);
    for (const el of remembered()) {
      const left = target.x?.[el.id] ?? 0;
      /* "instant": the rails scroll smoothly by default, and a restore
         should not play as an animation. */
      if (Math.abs(el.scrollLeft - left) > 1) el.scrollTo({ left, behavior: "instant" });
    }
    if (performance.now() < deadline) raf = requestAnimationFrame(tick);
    else finish();
  };
  raf = requestAnimationFrame(tick);
}

/* A full document load that came from Back or Forward (the page was not in
   the back/forward cache). */
function arrivedFromHistory(): boolean {
  const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
  return nav?.type === "back_forward";
}

/* True when the page on screen was reached with Back or Forward, which is
   the only time remembered state should be put back. */
export function cameFromHistory(): boolean {
  if (arrival !== null) return arrival === "history";
  return arrivedFromHistory();
}

export function readState<T>(id: string): T | undefined {
  return readAll()[urlKey()]?.state?.[id] as T | undefined;
}

export function writeState(id: string, value: unknown) {
  update((e) => ({ ...e, state: { ...e.state, [id]: value } }));
}

/* First load of the document. After Back or Forward, put the reader back
   and return true; otherwise return false and let the caller open the page
   at the top. */
export function restoreOnLoad(): boolean {
  if (!arrivedFromHistory()) { startFresh(); return false; }
  const e = readAll()[urlKey()];
  if (e) hold(e);
  return true;
}

export function installScrollMemory(): () => void {
  const onScroll = () => {
    if (frozen) return;
    cancelAnimationFrame(saveRaf);
    saveRaf = requestAnimationFrame(save);
  };
  /* The URL has already changed when popstate fires, and the page on screen
     is still the old one. Read the target now and freeze before any scroll
     event can file a position under the wrong address. */
  const onPopState = () => {
    if (window.location.pathname === shownPath) return;
    frozen = true;
    arrival = "history";
    pending = readAll()[urlKey()] ?? { y: 0 };
  };
  /* Leaving the document entirely, towards Terra, Spazio or another site. */
  const onPageHide = () => save();
  /* Back into a page kept whole in the back/forward cache, e.g. the home
     after Terra or Spazio. We do NOT trust the browser to have kept the
     positions: with scrollRestoration "manual", Safari on iOS brings the
     cached page back at the top, while Chrome keeps it. Putting them back
     ourselves makes every browser behave the same. Component state needs
     nothing: the cached page kept it. */
  const onPageShow = (e: PageTransitionEvent) => {
    if (!e.persisted) return;
    pending = null;
    arrival = "history";
    shownPath = window.location.pathname;
    const saved = readAll()[urlKey()];
    if (saved) hold(saved);
    else frozen = false;
  };

  shownPath = window.location.pathname;
  /* Capture, so the scroll of every inner rail is heard too, not only the
     page's own. */
  document.addEventListener("scroll", onScroll, { passive: true, capture: true });
  window.addEventListener("popstate", onPopState);
  window.addEventListener("pagehide", onPageHide);
  window.addEventListener("pageshow", onPageShow);
  return () => {
    cancelAnimationFrame(raf);
    cancelAnimationFrame(saveRaf);
    document.removeEventListener("scroll", onScroll, { capture: true });
    window.removeEventListener("popstate", onPopState);
    window.removeEventListener("pagehide", onPageHide);
    window.removeEventListener("pageshow", onPageShow);
  };
}
