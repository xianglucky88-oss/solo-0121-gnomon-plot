import { dot, subtract, times } from './vector.js';
import { contains } from './plate.js';
export function shadow(plane, tip, sun) {
  if (sun.vector[2] <= 1e-8) return { state: 'night', point: null };
  const incidence = dot(sun.vector, plane.normal);
  if (incidence <= 1e-8) return { state: 'rear', point: null };
  const origin = subtract(tip, times(sun.vector, dot(tip, plane.normal) / incidence));
  const point = [dot(origin, plane.u), dot(origin, plane.v)];
  return { state: contains(plane, point) ? 'on' : 'off', point };
}
