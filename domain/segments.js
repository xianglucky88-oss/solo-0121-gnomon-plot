import { clipSegment } from './clip.js';
export function segments(samples, plate) {
  const parts = [];
  let current = null;
  for (let i = 1; i < samples.length; i++) {
    const a = samples[i - 1].point, b = samples[i].point;
    const segment = a && b ? clipSegment(a, b, plate) : null;
    if (!segment) { current = null; continue; }
    const [from, to] = segment;
    if (Math.hypot(to[0] - from[0], to[1] - from[1]) < 1e-8) continue;
    const tail = current?.at(-1);
    if (!tail || Math.hypot(tail[0] - from[0], tail[1] - from[1]) > 1e-6) {
      current = [from]; parts.push(current);
    }
    current.push(to);
  }
  return parts;
}
