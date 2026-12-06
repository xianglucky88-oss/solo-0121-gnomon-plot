import { byId } from './dom.js';
const keys = ['latitude','azimuth','tilt','width','height','extension','tipX','tipY','queryTime','queryDeclination'];
export function fromFields() { return Object.fromEntries(keys.map(key => [key, byId(key).valueAsNumber])); }
export function toFields(options) { for (const key of keys) byId(key).value = options[key]; }
