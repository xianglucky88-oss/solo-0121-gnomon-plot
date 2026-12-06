import assert from 'node:assert/strict';
import { analyze, example } from '../domain/analysis.js';
import { plate } from '../domain/plate.js';
import { tip } from '../domain/gnomon.js';
import { shadow } from '../domain/shadow.js';
import { sunlight } from '../domain/sun.js';

const sample = example();
const result = analyze(sample);
const plane = plate(sample.plate), pin = tip(plane, sample.plate);

export const analysisChecks = {
  'visibility-partitions'() {
    for (const row of result.rows) {
      assert.equal(row.intervals[0].from, sample.hours.from);
      assert.equal(row.intervals.at(-1).to, sample.hours.to);
      assert.ok(Math.abs(Object.values(row.minutes).reduce((a, b) => a + b, 0) - (sample.hours.to - sample.hours.from) * 60) < 1e-6);
      assert.ok(row.intervals.every((interval, i) => !i || Math.abs(row.intervals[i - 1].to - interval.from) < 1e-8));
    }
  },
  'visibility-shadow-crosscheck'() {
    for (const row of result.rows) {
      for (let hour = sample.hours.from + 0.005; hour < sample.hours.to; hour += 0.011) {
        const position = shadow(plane, pin, sunlight(sample.plate.latitude, row.declination, hour));
        const zone = sample.zones[0];
        const [x, y] = position.point ?? [Infinity, Infinity];
        const blocked = position.state === 'on' && x >= zone.left && x <= zone.right && y >= zone.bottom && y <= zone.top;
        const interval = row.intervals.find(entry => hour >= entry.from && hour < entry.to);
        assert.equal(interval.state, blocked ? 'blocked' : position.state);
      }
    }
  },
  'visibility-narrow-zone'() {
    const [x, y] = shadow(plane, pin, sunlight(sample.plate.latitude, 0, 12.024)).point;
    const zones = [{ left: x - 0.1, right: x + 0.1, bottom: y - 0.1, top: y + 0.1 }];
    const { rows: [{ intervals, minutes }], svg } = analyze({ ...sample, days: [0], zones });
    assert.ok(minutes.blocked > 0 && minutes.blocked < 1);
    assert.ok(intervals.some(interval => interval.state === 'blocked' && interval.from < 12.024 && interval.to > 12.024));
    assert.match(svg, /遮挡/);
  },
  'visibility-overlap-union'() {
    const duplicate = analyze({ ...sample, zones: [...sample.zones, ...sample.zones] });
    assert.deepEqual(duplicate.rows, result.rows);
    assert.throws(() => analyze({ ...sample, zones: [{ left: 0, right: 0, bottom: 0, top: 5 }] }), /宽高须为正/);
  },
};
