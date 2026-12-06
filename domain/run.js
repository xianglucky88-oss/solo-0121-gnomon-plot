import { settings } from './settings.js';
import { plate } from './plate.js';
import { tip } from './gnomon.js';
import { hourLines } from './hour-lines.js';
import { seasonLines } from './season-lines.js';
import { describeLines } from './legend.js';
import { query } from './query.js';
import { plateSvg } from './svg.js';
export function run(input) {
  const options = settings(input);
  const plane = plate(options), pin = tip(plane, options);
  const hours = hourLines(plane, pin, options.latitude), seasons = seasonLines(plane, pin, options.latitude);
  const readout = query(plane, pin, options);
  return { options, plane, hours, seasons, readout, legend: [...describeLines(hours), ...describeLines(seasons)], svg: plateSvg(plane, { hours, seasons }, options) };
}
