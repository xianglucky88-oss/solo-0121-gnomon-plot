export function present(result) {
  return {
    summary: `${result.rows.length} 组太阳赤纬 · 真太阳时 ${result.hours.from}–${result.hours.to}`,
    headings: ['赤纬', '可读分钟', '遮挡分钟', '板外分钟', '板背分钟', '地平线下分钟'],
    rows: result.rows.map(({ declination, minutes }) => [declination, ...['on', 'blocked', 'off', 'rear', 'night'].map(state => minutes[state].toFixed(2))]),
    svg: result.svg,
  };
}
