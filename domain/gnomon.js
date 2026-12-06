import { times } from './vector.js';
export function tip(plane, settings) {
  const u = times(plane.u, settings.tipX);
  const v = times(plane.v, settings.tipY);
  const n = times(plane.normal, settings.extension);
  return u.map((coordinate, k) => coordinate + v[k] + n[k]);
}
