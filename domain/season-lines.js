import { spaced, sample } from './samples.js';
import { segments } from './segments.js';
export function seasonLines(plane, pin, latitude) {
  const hours = spaced(0, 24, 288);
  return [[-23.44,'−23.44°'], [0,'0°'], [23.44,'+23.44°']].map(([dec, label], index) => ({
    key: `season-${index}`, label,
    pieces: segments(sample(plane, pin, latitude, hours.map(hour => [hour, dec])), plane),
  }));
}
