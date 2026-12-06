import { radians } from './angles.js';
import { cross } from './vector.js';
export function plate(config) {
  const az = radians(config.azimuth), tilt = radians(config.tilt);
  const normal = [Math.sin(az) * Math.sin(tilt), Math.cos(az) * Math.sin(tilt), Math.cos(tilt)];
  const u = [-Math.cos(az), Math.sin(az), 0];
  const v = cross(normal, u);
  return { u, v, normal, width: config.width, height: config.height };
}
export function contains(plane, point) {
  return Math.abs(point[0]) <= plane.width / 2 && Math.abs(point[1]) <= plane.height / 2;
}
