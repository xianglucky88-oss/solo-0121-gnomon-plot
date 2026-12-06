const fixed = n => Number(n.toFixed(4));
function pathLines(lines, stroke) {
  return lines.flatMap(line => line.pieces.map(points => `<polyline id="${line.key}-${lines.indexOf(line)}-${line.pieces.indexOf(points)}" stroke="${stroke}" points="${points.map(([x,y]) => `${fixed(x)},${fixed(-y)}`).join(' ')}"/>`)).join('');
}
export function plateSvg(plane, plot, options) {
  const { width, height } = plane;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}mm" height="${height}mm" viewBox="${-width/2} ${-height/2} ${width} ${height}"><title>真太阳时晷线刻板</title><g fill="none" stroke-width="0.5"><rect x="${-width/2}" y="${-height/2}" width="${width}" height="${height}" stroke="#4b3428"/>${pathLines(plot.hours, '#633112')}${pathLines(plot.seasons, '#a55e43')}<circle cx="${options.tipX}" cy="${-options.tipY}" r="2" stroke="#4b3428"/></g></svg>`;
}
