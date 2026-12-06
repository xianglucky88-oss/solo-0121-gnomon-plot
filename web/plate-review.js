import { byId } from './dom.js';
import { showMetrics } from './metrics.js';
import { showTable } from './table.js';
export const stateName = { on: '板上', off: '板外', rear: '板背受光', night: '太阳在地平线下' };
export function review(result) {
  const { plane, legend, readout } = result;
  const coordinates = readout.point?.map(x => x.toFixed(1)).join('，');
  showMetrics(byId('metrics'), [['板面', `${plane.width} × ${plane.height} mm`], ['落点状态', stateName[readout.state]], ['板坐标（mm）', coordinates ?? '—'], ['太阳高度', `${readout.altitude.toFixed(1)}°`]]);
  showTable(byId('evidence'), ['刻线','状态','段数','线长（mm）'], legend.map(line => [line.label, line.visible ? '可刻' : '无板内段', line.pieces, line.length.toFixed(1)]));
}
