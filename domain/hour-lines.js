import { spaced, sample } from './samples.js';
import { segments } from './segments.js';
export function hourLines(plane, pin, latitude) {
  const declinations = spaced(-23.44, 23.44, 100);
  return spaced(0, 24, 24).slice(0, -1).map(hour => ({
    key: `hour-${hour}`, label: `${String(hour).padStart(2,'0')}:00`,
    pieces: segments(sample(plane, pin, latitude, declinations.map(dec => [hour,dec])), plane),
  }));
}
