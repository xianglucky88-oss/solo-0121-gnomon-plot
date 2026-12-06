export const radians = degrees => degrees * Math.PI / 180;
export const degrees = radians => radians * 180 / Math.PI;
export const wrapAngle = angle => (angle % 360 + 360) % 360;
