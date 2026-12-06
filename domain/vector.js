export const dot = (a, b) => a[0]*b[0] + a[1]*b[1] + a[2]*b[2];
export const cross = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
export const subtract = (a, b) => a.map((entry, i) => entry - b[i]);
export const times = (a, scale) => a.map(entry => entry * scale);
