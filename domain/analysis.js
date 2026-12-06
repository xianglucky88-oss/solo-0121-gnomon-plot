import { array, number, object, requireInput } from './input.js';
import { settings } from './settings.js';
import { plate } from './plate.js';
import { tip } from './gnomon.js';
import { demo } from './demo.js';
import { dayIntervals } from './visibility/intervals.js';
import { visibilityChart } from './visibility/chart.js';

export function example() {
  return { plate: demo(), days: [-23.44, -12, 0, 12, 23.44], hours: { from: 5, to: 19 },
    zones: [{ left: -24, right: 1, bottom: -92, top: 25 }] };
}

export function analyze(value) {
  const input = object(value, '可读时段');
  const config = settings(input.plate);
  const plane = plate(config), pin = tip(plane, config);
  const range = object(input.hours, '真太阳时范围');
  const hours = { from: number(range.from, 0, 24, '起时'), to: number(range.to, 0, 24, '止时') };
  requireInput(hours.to - hours.from >= 1 / 60, '时段不得短于一分钟');
  const days = array(input.days, 1, 24, '赤纬采样').map((value, index) => ({
    index: index + 1, declination: number(value, -23.45, 23.45, '太阳赤纬'),
  }));
  const zones = array(input.zones ?? [], 0, 12, '不可刻读区').map(value => {
    const zone = object(value, '遮挡矩形');
    const left = number(zone.left, -config.width / 2, config.width / 2, '左边界');
    const right = number(zone.right, -config.width / 2, config.width / 2, '右边界');
    const bottom = number(zone.bottom, -config.height / 2, config.height / 2, '下边界');
    const top = number(zone.top, -config.height / 2, config.height / 2, '上边界');
    requireInput(left < right && bottom < top, '遮挡区宽高须为正');
    return { left, right, bottom, top };
  });
  const rows = days.map(day => dayIntervals(config, plane, pin, day, zones, hours));
  return { hours, zones, rows, svg: visibilityChart(rows, hours) };
}
