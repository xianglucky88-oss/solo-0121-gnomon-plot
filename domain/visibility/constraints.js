import { radians } from '../angles.js';
import { dot } from '../vector.js';

export function dailySun(latitude, declination) {
  const phi = radians(latitude), delta = radians(declination);
  return {
    constant: [0, Math.sin(delta) * Math.cos(phi), Math.sin(delta) * Math.sin(phi)],
    cosine: [0, -Math.cos(delta) * Math.sin(phi), Math.cos(delta) * Math.cos(phi)],
    sine: [-Math.cos(delta), 0, 0],
  };
}

// Each boundary is a plane through the pin tip. For incidence > 0,
// sign(dot(sun, boundary)) equals sign(shadow axis minus boundary coordinate).
function edgeNormal(axis, normal, height, tipCoordinate, margin) {
  return normal.map((value, index) => (tipCoordinate - margin) * value - height * axis[index]);
}

export function dailyBoundaries(sun, plane, config, zones) {
  const rectangles = [{ left: -plane.width / 2, right: plane.width / 2, bottom: -plane.height / 2, top: plane.height / 2 }, ...zones];
  const normals = [[0, 0, 1], plane.normal];
  for (const { left, right, bottom, top } of rectangles) {
    for (const margin of [left, right]) normals.push(edgeNormal(plane.u, plane.normal, config.extension, config.tipX, margin));
    for (const margin of [bottom, top]) normals.push(edgeNormal(plane.v, plane.normal, config.extension, config.tipY, margin));
  }
  return normals.map((normal, index) => [dot(sun.constant, normal) - (index < 2 ? 1e-8 : 0), dot(sun.cosine, normal), dot(sun.sine, normal)]);
}
