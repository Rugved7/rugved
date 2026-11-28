// Tiny event bus for the site's Batman effects, so any component can trigger them.
export const EVENTS = {
  palette: "batcave:palette",
  signal: "batcave:signal",
  bats: "batcave:bats",
  batmobile: "batcave:batmobile",
} as const;

export function trigger(name: (typeof EVENTS)[keyof typeof EVENTS]) {
  window.dispatchEvent(new Event(name));
}

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
