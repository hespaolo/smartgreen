import { createSpring, type Spring } from "./spring";

/* The page scroll, on a spring.
 *
 * A wheel notch no longer teleports the page by a fixed step. It moves the
 * spring's target, and the page follows: it gathers speed, then eases out
 * into the stop. Critically damped, so there is no overshoot and no bounce
 * at the end, only the ramp up and the settle.
 *
 * The page still scrolls natively. We drive window.scrollTo rather than
 * translating a wrapper, so sticky bands, scroll driven animations, find in
 * page and the scrollbar all keep working. Touch is left alone: a finger
 * already has the platform's own momentum. The keyboard is left alone too.
 *
 * Successive notches re-target from the current position and velocity, so a
 * fast run of wheel events reads as one continuous glide, not a stutter. */

const RESPONSE = 0.55;

let spring: Spring | null = null;
/* The position we last wrote. If the page is somewhere else when the next
   frame comes round, something else moved it (the scrollbar, the router, a
   key) and the spring lets go instead of fighting it. */
let written = 0;

function maxScroll() {
  return document.documentElement.scrollHeight - window.innerHeight;
}

function clamp(y: number) {
  return Math.max(0, Math.min(maxScroll(), y));
}

function getSpring(): Spring {
  if (spring) return spring;
  spring = createSpring({
    damping: 1,
    response: RESPONSE,
    onUpdate(value) {
      if (Math.abs(window.scrollY - written) > 2) {
        spring!.stop();
        return;
      }
      window.scrollTo(0, value);
      written = window.scrollY;
    },
  });
  return spring;
}

function reduced() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* Take the spring from where the page actually is, unless it is already
   carrying the page somewhere. */
function sync(s: Spring) {
  if (!s.isAnimating() || Math.abs(window.scrollY - written) > 2) {
    s.set(window.scrollY);
    written = window.scrollY;
  }
}

/* Travel to a position with the same ease as the wheel. */
export function smoothScrollTo(top: number) {
  if (reduced()) { window.scrollTo(0, top); return; }
  const s = getSpring();
  sync(s);
  s.to(clamp(top));
}

/* Does something between the pointer and the page want this wheel event
   itself? A carousel rail, the mobile menu sheet, any inner scroller that
   still has room in that direction. */
function innerScroller(target: EventTarget | null, dy: number): boolean {
  let el = target instanceof Element ? target : null;
  while (el && el !== document.body && el !== document.documentElement) {
    const style = getComputedStyle(el);
    const oy = style.overflowY;
    if ((oy === "auto" || oy === "scroll") && el.scrollHeight > el.clientHeight) {
      const atTop = el.scrollTop <= 0;
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
      if ((dy < 0 && !atTop) || (dy > 0 && !atBottom)) return true;
    }
    el = el.parentElement;
  }
  return false;
}

export function installSmoothWheel(): () => void {
  const onWheel = (e: WheelEvent) => {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (reduced()) return;
    /* Sideways gestures belong to the carousels and the bento. */
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    /* A modal owns the scroll while it is open. */
    if (document.querySelector("dialog[open]")) return;
    if (innerScroller(e.target, e.deltaY)) return;

    let dy = e.deltaY;
    if (e.deltaMode === 1) dy *= 16;
    else if (e.deltaMode === 2) dy *= window.innerHeight;
    if (dy === 0) return;

    e.preventDefault();
    const s = getSpring();
    sync(s);
    /* Accumulate on the target, not on the current position, so a quick run
       of notches adds up to the distance the reader asked for. */
    const base = s.isAnimating() ? s.target() : window.scrollY;
    s.to(clamp(base + dy));
  };

  window.addEventListener("wheel", onWheel, { passive: false });
  return () => {
    window.removeEventListener("wheel", onWheel);
    spring?.stop();
  };
}
