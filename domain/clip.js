export function clipSegment(a, b, size) {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  let start = 0, end = 1;
  const distances = [[-dx, a[0] + size.width/2], [dx, size.width/2 - a[0]], [-dy, a[1] + size.height/2], [dy, size.height/2 - a[1]]];
  for (const [delta, distance] of distances) {
    if (delta === 0) { if (distance < 0) return null; continue; }
    const t = distance / delta;
    if (delta < 0) start = Math.max(start, t);
    else end = Math.min(end, t);
    if (start > end) return null;
  }
  const at = t => [a[0] + t * dx, a[1] + t * dy];
  return [at(start), at(end)];
}
