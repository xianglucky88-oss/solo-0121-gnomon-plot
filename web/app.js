import { mountAnalysis } from './analysis-panel.js';
import { fetchDemo, submit } from './api.js';
import { byId } from './dom.js';
import { exclusive } from './busy.js';
import { report } from './status.js';
import { download, downloadJson } from './download.js';
import { readJsonFile } from './import-json.js';
import { canvasPoint } from './canvas.js';
import { drawPlate } from './board-view.js';
import { review } from './plate-review.js';
import { fromFields, toFields } from './plate-fields.js';

const call = exclusive(byId('workspace'));
const canvas = byId('preview');
let result, scale;
async function update(input) {
  const next = await submit(input);
  result = next; toFields(next.options);
  scale = drawPlate(canvas, result); review(result);
  byId('inspect').textContent = '褐色为整点时线，赭色为季节线，绿色定位当前针尖影。';
  report('刻板已更新');
}
const reset = () => call(async () => update(await fetchDemo()));
byId('demo').onclick = reset;
byId('load').onchange = event => call(async () => {
  try { await update(await readJsonFile(event.target.files[0])); }
  finally { event.target.value = ''; }
});
byId('apply').onclick = () => call(() => update(fromFields()));
byId('svg').onclick = () => result && download('斜面晷线.svg', result.svg, 'image/svg+xml');
byId('params').onclick = () => result && downloadJson('晷板参数.json', result.options);
canvas.onclick = event => {
  if (!result) return;
  const [x, y] = canvasPoint(canvas, event);
  const u = (x - canvas.width/2)/scale, v = (canvas.height/2 - y)/scale;
  const inside = Math.abs(u) <= result.plane.width/2 && Math.abs(v) <= result.plane.height/2;
  byId('inspect').textContent = inside ? `板面坐标 ${u.toFixed(1)}，${v.toFixed(1)} mm` : '光标在刻板外';
};
reset();

mountAnalysis({ hidden: [], fromCurrent: () => ({ plate: fromFields() }) });
