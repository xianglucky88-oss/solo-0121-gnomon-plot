import { number, object, requireInput } from './input.js';
export function settings(input) {
  const value = object(input, '刻板设置');
  const bounds = {
    latitude: [-89.9, 89.9, '纬度'], azimuth: [0, 360, '法线方位'], tilt: [0, 179, '板面倾角'],
    width: [40, 1000, '板宽'], height: [40, 1000, '板高'], extension: [2, 400, '针尖离板高'],
    tipX: [-500, 500, '针尖横位'], tipY: [-500, 500, '针尖纵位'],
    queryTime: [0, 24, '真太阳时'], queryDeclination: [-23.45, 23.45, '太阳赤纬'],
  };
  const result = Object.fromEntries(Object.entries(bounds).map(([key, [lo, hi, label]]) => [key, number(value[key], lo, hi, label)]));
  requireInput(Math.abs(result.tipX) <= result.width / 2 && Math.abs(result.tipY) <= result.height / 2, '针尖垂足须在刻板内');
  return result;
}
