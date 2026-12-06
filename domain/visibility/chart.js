const colors = { on: '#376b42', blocked: '#943a33', off: '#b78041', rear: '#786784', night: '#435062' };
const labels = { on: '可读', blocked: '遮挡', off: '板外', rear: '板背', night: '地平线下' };
const decimal = value => Number(value.toFixed(6));

export function visibilityChart(rows, hours) {
  const width = 960, start = 126, span = 780, firstRow = 58, rowHeight = 30;
  const x = hour => decimal(start + (hour - hours.from) / (hours.to - hours.from) * span);
  const height = firstRow + rowHeight * rows.length + 42;
  const marks = Array.from({ length: 7 }, (_, index) => hours.from + (hours.to - hours.from) * index / 6);
  const scale = marks.map(hour => `<text x="${x(hour)}" y="42" text-anchor="middle">${hour.toFixed(2)}</text>`);
  const bands = rows.flatMap((row, index) => {
    const y = firstRow + index * rowHeight;
    return [`<text x="12" y="${y + 16}">赤纬 ${row.declination.toFixed(2)}°</text>`, ...row.intervals.map(interval =>
      `<rect x="${x(interval.from)}" y="${y}" width="${decimal(x(interval.to) - x(interval.from))}" height="21" fill="${colors[interval.state]}"><title>${labels[interval.state]} ${interval.from.toFixed(3)}–${interval.to.toFixed(3)}</title></rect>`)];
  });
  const legend = Object.keys(colors).map((state, index) => {
    const x = start + index * 134;
    return `<rect x="${x}" y="${height - 31}" width="15" height="15" fill="${colors[state]}"/><text x="${x + 22}" y="${height - 18}">${labels[state]}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img"><title>真太阳时可读区间</title><rect width="100%" height="100%" fill="#fffdf7"/><g fill="#302921" font-family="sans-serif" font-size="14">${[...scale, ...bands, ...legend].join('')}</g></svg>`;
}
