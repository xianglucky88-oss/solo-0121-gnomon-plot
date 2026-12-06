import assert from 'node:assert/strict';
import { demo } from '../domain/demo.js';
import { run } from '../domain/run.js';
import { plate } from '../domain/plate.js';
import { dot } from '../domain/vector.js';
import { sunlight } from '../domain/sun.js';
import { clipSegment } from '../domain/clip.js';
const sample = demo();
const result = run(sample);
export const verifications = {
  setup() { assert.equal(result.plane.width, sample.width); assert.throws(() => run({ ...sample, tipX: 200 })); },
  frame() { const p = plate(sample); assert.ok(Math.abs(dot(p.u, p.normal)) < 1e-12); assert.ok(Math.abs(dot(p.v,p.v)-1) < 1e-12); },
  sunlight() { assert.ok(Math.abs(sunlight(0,0,12).altitude-90) < 1e-10); assert.ok(sunlight(0,0,6).vector[0] > 0); },
  facing() { assert.equal(run({ ...sample, queryTime: 0 }).readout.state, 'night'); assert.equal(run({ ...sample, tilt: 90, azimuth: 0 }).readout.state, 'rear'); },
  clipping() { assert.deepEqual(clipSegment([-6,0],[8,0],{width:4,height:6}),[[-2,0],[2,0]]); assert.equal(clipSegment([-6,5],[8,5],{width:4,height:6}),null); },
  hour() { assert.equal(result.hours.length, 24); assert.ok(result.hours[12].pieces.length > 0); assert.equal(result.hours[0].pieces.length, 0); },
  seasonal() { assert.equal(result.seasons.length, 3); assert.ok(result.seasons.every(line => line.pieces.length > 0)); },
  readout() { assert.equal(result.readout.state, 'on'); assert.equal(run({ ...sample, width: 40, height: 60, extension: 390 }).readout.state, 'off'); },
  evidence() { assert.equal(result.legend.length, 27); assert.ok(result.legend.some(row => row.length > 10)); },
  svg() { assert.ok(result.svg.includes('width="280mm"')); assert.ok(result.svg.includes('<polyline')); assert.equal(run(JSON.parse(JSON.stringify(sample))).svg, result.svg); },
};
