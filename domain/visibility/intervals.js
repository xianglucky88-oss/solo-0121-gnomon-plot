import { degrees } from '../angles.js';
import { shadow } from '../shadow.js';
import { sunlight } from '../sun.js';
import { dailyBoundaries, dailySun } from './constraints.js';

const epsilon = 1e-9;

function crossingHours([constant, cosine, sine]) {
  const amplitude = Math.hypot(cosine, sine);
  if (amplitude <= epsilon || Math.abs(constant) >= amplitude) return [];
  const phase = Math.atan2(sine, cosine);
  const offset = Math.acos(-constant / amplitude);
  return [phase - offset, phase + offset].map(angle => {
    const unwrapped = 12 + degrees(angle) / 15;
    return ((unwrapped % 24) + 24) % 24;
  });
}

function condition(reading, zones) {
  if (reading.state !== 'on') return reading.state;
  const [x, y] = reading.point;
  return zones.some(zone => x >= zone.left && x <= zone.right && y >= zone.bottom && y <= zone.top)
    ? 'blocked' : 'on';
}

export function dayIntervals(config, plane, pin, day, zones, hours) {
  const sun = dailySun(config.latitude, day.declination);
  const crossings = dailyBoundaries(sun, plane, config, zones).flatMap(crossingHours);
  const breaks = [hours.from, ...crossings.filter(hour => hour > hours.from && hour < hours.to).sort((a, b) => a - b), hours.to];
  const intervals = [];
  for (let index = 1; index < breaks.length; index += 1) {
    const from = breaks[index - 1], to = breaks[index];
    if (to - from <= epsilon) continue;
    const position = sunlight(config.latitude, day.declination, (from + to) / 2);
    const state = condition(shadow(plane, pin, position), zones);
    const previous = intervals.at(-1);
    if (previous?.state === state) previous.to = to;
    else intervals.push({ from, to, state });
  }
  const minutes = { on: 0, night: 0, rear: 0, off: 0, blocked: 0 };
  for (const interval of intervals) minutes[interval.state] += (interval.to - interval.from) * 60;
  return { ...day, intervals, minutes };
}
