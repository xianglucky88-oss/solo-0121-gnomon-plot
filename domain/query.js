import { sunlight } from './sun.js';
import { shadow } from './shadow.js';
export function query(plane, pin, options) {
  const sun = sunlight(options.latitude, options.queryDeclination, options.queryTime);
  return { ...shadow(plane, pin, sun), altitude: sun.altitude, azimuth: sun.azimuth, hour: options.queryTime, declination: options.queryDeclination };
}
