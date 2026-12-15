// Postcard Pairs — shared constants: scene size, scoring, palette, timing.
export const SCENE_W = 600;
export const SCENE_H = 540;

export const SCORE_FIND = 1000;
export const SCORE_COMBO_STEP = 250;
export const COMBO_WINDOW_MS = 8000;
export const SCORE_MISS = -150;
export const SCORE_HINT = -300;
export const HINTS_PER_LEVEL = 3;

export const PALETTE = {
  ink: '#2b2340',
  paper: '#fff7e8',
  cream: '#f7ead2',
  coral: '#ff6b57',
  coralDark: '#d94f3d',
  teal: '#1f8a8a',
  tealDark: '#146666',
  gold: '#f2b33d',
  goldDark: '#c98a1d',
  plum: '#5b3a6e',
  sky: '#aee3f5',
  leaf: '#4da65a',
  leafDark: '#357544',
};

export const FONT_DISPLAY = '"Trebuchet MS", "Segoe UI", system-ui, sans-serif';

export function formatClock(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return m + ':' + String(r).padStart(2, '0');
}

export function clamp(value, low, high) {
  return Math.min(high, Math.max(low, value));
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

// Deterministic pseudo-random from a seed, so decorative detail (stars,
// fruit, bricks) lands identically on both postcards and every run.
export function seededRandom(seed) {
  let state = seed >>> 0 || 1;
  return function next() {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    state >>>= 0;
    return state / 4294967296;
  };
}
