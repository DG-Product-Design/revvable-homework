export const rippleDefaults = {
  rippleEllipticity: 25,
  rippleTravel: 100,
  rippleLiftHeight: 100,
  rippleSize: 100,
  rippleSettleTime: 1.09,
  rippleFlickSensitivity: 100,
};

export const fullscreenRipplePresets = {
  original: rippleDefaults,
  shortTravel: {
    rippleEllipticity: 47,
    rippleTravel: 5,
    rippleLiftHeight: 100,
    rippleSize: 120,
    rippleSettleTime: 0.62,
    rippleFlickSensitivity: 38,
  },
};

export const fullscreenRippleDefaults = fullscreenRipplePresets.shortTravel;

export const rippleRanges = {
  rippleEllipticity: { min: 0, max: 100, step: 1 },
  rippleTravel: { min: 0, max: 200, step: 1 },
  rippleLiftHeight: { min: 0, max: 200, step: 1 },
  rippleSize: { min: 50, max: 175, step: 1 },
  rippleSettleTime: { min: 0.3, max: 2.5, step: 0.01 },
  rippleFlickSensitivity: { min: 0, max: 200, step: 1 },
};

export function resolveRippleSetting(key, value) {
  const { min, max } = rippleRanges[key];
  return Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : rippleDefaults[key];
}
