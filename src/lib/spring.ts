/* A small spring, on Apple's model.
 *
 * Apple replaced the physics triplet (mass, stiffness, damping) with two
 * parameters a designer can actually reason about, and that is the API here:
 *
 *   damping   1.0 = critically damped, settles with no overshoot.
 *             < 1.0 overshoots. Reserve bounce for motion the user threw.
 *   response  how quickly the value reaches the target, in seconds. This is
 *             NOT a duration: a spring has no fixed duration, its settle time
 *             emerges from the parameters.
 *
 * Why hand rolled rather than a library: this site ships one interactive
 * component, and the whole build is budgeted at near zero JavaScript. 80 lines
 * costs less than 18KB and gives exact control over the two behaviours that
 * actually matter, which are interruption and velocity handoff.
 *
 * The important property is that `to()` re-targets from the CURRENT value and
 * the CURRENT velocity. Animating from the target value, or resetting velocity
 * to zero on re-target, is what produces the visible jump and the "brick wall"
 * when a gesture reverses. */

export type SpringOptions = {
  damping?: number;
  response?: number;
  onUpdate: (value: number, velocity: number) => void;
  onRest?: () => void;
};

export type Spring = {
  to: (target: number, initialVelocity?: number) => void;
  set: (value: number) => void;
  get: () => number;
  target: () => number;
  getVelocity: () => number;
  stop: () => void;
  isAnimating: () => boolean;
};

export function createSpring({
  damping = 1, response = 0.4, onUpdate, onRest,
}: SpringOptions): Spring {
  let value = 0;
  let velocity = 0;
  let target = 0;
  let frame: number | null = null;
  let last = 0;

  const omega = (2 * Math.PI) / response;

  const step = (now: number) => {
    /* Clamp dt so a backgrounded tab does not explode the integration. */
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;

    /* Semi implicit Euler, substepped for stability at stiff settings. */
    const steps = Math.max(1, Math.ceil(dt / (1 / 240)));
    const h = dt / steps;
    for (let i = 0; i < steps; i++) {
      const displacement = value - target;
      const accel = -omega * omega * displacement - 2 * damping * omega * velocity;
      velocity += accel * h;
      value += velocity * h;
    }

    const settled = Math.abs(value - target) < 0.001 && Math.abs(velocity) < 0.01;
    if (settled) {
      value = target;
      velocity = 0;
      frame = null;
      onUpdate(value, 0);
      onRest?.();
      return;
    }
    const current = frame;
    onUpdate(value, velocity);
    /* onUpdate may have stopped us; do not resurrect the loop. */
    if (frame !== current) return;
    frame = requestAnimationFrame(step);
  };

  const start = () => {
    if (frame !== null) return;
    last = performance.now();
    frame = requestAnimationFrame(step);
  };

  return {
    to(next, initialVelocity) {
      target = next;
      /* Carry the existing velocity through the re-target unless the caller
         hands us the gesture's release velocity. Either way we never zero it. */
      if (initialVelocity !== undefined) velocity = initialVelocity;
      start();
    },
    set(next) {
      if (frame !== null) { cancelAnimationFrame(frame); frame = null; }
      value = next;
      target = next;
      velocity = 0;
      onUpdate(value, 0);
    },
    get: () => value,
    target: () => target,
    getVelocity: () => velocity,
    stop() {
      if (frame !== null) { cancelAnimationFrame(frame); frame = null; }
      /* Velocity is deliberately kept: a gesture that grabs a moving element
         should inherit the motion it interrupted. */
    },
    isAnimating: () => frame !== null,
  };
}

/* Where a flick is going, not where the finger left off. The exponential decay
   form is what Apple ships; the textbook v^2/(2a) is not.
   decelerationRate 0.998 is the normal scroll feel, 0.99 is snappier. */
export function project(velocity: number, decelerationRate = 0.998): number {
  return ((velocity / 1000) * decelerationRate) / (1 - decelerationRate);
}

/* Progressive resistance past a boundary. A hard stop reads as frozen. */
export function rubberband(overshoot: number, dimension: number, constant = 0.55): number {
  return (overshoot * dimension * constant) / (dimension + constant * Math.abs(overshoot));
}

/* Tracks the last few pointer samples so release velocity is the gesture's
   real velocity, not the jitter of a single final move event. */
export function createVelocityTracker(sampleWindowMs = 100) {
  let samples: { t: number; v: number }[] = [];
  return {
    add(position: number) {
      const t = performance.now();
      samples.push({ t, v: position });
      samples = samples.filter((s) => t - s.t <= sampleWindowMs);
    },
    velocity(): number {
      if (samples.length < 2) return 0;
      const first = samples[0]!;
      const last = samples[samples.length - 1]!;
      const dt = (last.t - first.t) / 1000;
      if (dt <= 0) return 0;
      return (last.v - first.v) / dt;
    },
    reset() { samples = []; },
  };
}
