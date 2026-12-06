import { prepare } from './canvas.js';
export function drawPlate(canvas, result) {
  const ctx = prepare(canvas, '#e9d8b8');
  const { width, height } = result.plane;
  const scale = Math.min((canvas.width - 70)/width, (canvas.height - 65)/height);
  ctx.translate(canvas.width/2, canvas.height/2); ctx.scale(scale, -scale);
  ctx.fillStyle = '#fcf3dc'; ctx.fillRect(-width/2, -height/2, width, height);
  ctx.strokeStyle = '#5b3926'; ctx.lineWidth = 1 / scale;
  ctx.strokeRect(-width/2, -height/2, width, height);
  for (const [lines, color] of [[result.hours,'#673818'], [result.seasons,'#a85d3e']]) {
    ctx.strokeStyle = color; ctx.beginPath();
    for (const line of lines) for (const curve of line.pieces) {
      ctx.moveTo(...curve[0]);
      for (const point of curve.slice(1)) ctx.lineTo(...point);
    }
    ctx.stroke();
  }
  point(ctx, result.options.tipX, result.options.tipY, '#733a25', scale);
  if (result.readout.state === 'on') point(ctx, ...result.readout.point, '#2c7066', scale);
  return scale;
}
function point(ctx, x, y, color, scale) {
  ctx.beginPath(); ctx.arc(x, y, 4 / scale, 0, Math.PI*2); ctx.fillStyle = color; ctx.fill();
}
