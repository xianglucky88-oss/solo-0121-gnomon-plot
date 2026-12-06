import { degrees, radians, wrapAngle } from './angles.js';
export function sunlight(latitude, declination, trueHour) {
  const phi = radians(latitude), delta = radians(declination), hour = radians((trueHour - 12) * 15);
  const east = -Math.cos(delta) * Math.sin(hour);
  const north = Math.sin(delta) * Math.cos(phi) - Math.cos(delta) * Math.sin(phi) * Math.cos(hour);
  const up = Math.sin(delta) * Math.sin(phi) + Math.cos(delta) * Math.cos(phi) * Math.cos(hour);
  return { vector: [east, north, up], altitude: degrees(Math.asin(Math.max(-1, Math.min(1, up)))), azimuth: wrapAngle(degrees(Math.atan2(east, north))) };
}
