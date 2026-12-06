import { sunlight } from './sun.js';
import { shadow } from './shadow.js';
export function sample(plane, pin, latitude, specs) {
  return specs.map(([hour, dec]) => shadow(plane, pin, sunlight(latitude, dec, hour)));
}
export function spaced(lo, hi, steps) {
  return Array.from({ length: steps + 1 }, (_, n) => lo + (hi - lo) * n / steps);
}
