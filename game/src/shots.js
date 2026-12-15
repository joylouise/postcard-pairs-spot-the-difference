// Postcard Pairs — deterministic screenshot setups (?shot=cover|levels|
// night|complete). Every state is reached through the real game logic:
// differences are found by calling the same guess() a click calls.
import { guess } from './state.js';

export function shotMode() {
  const params = new URLSearchParams(window.location.search);
  return params.get('shot');
}

// Find the named differences at fixed timestamps so score/combo are stable.
export function preFind(game, ids, startMs) {
  let at = startMs;
  for (const id of ids) {
    const diff = game.level.differences.find((d) => d.id === id);
    if (diff) guess(game, diff.x, diff.y, at);
    at += 4200;
  }
  return at;
}

export const SHOT_PLANS = {
  // Cover: Lantern Harbor mid-hunt — 4 ringed, 3 still hiding, counter loud.
  cover: {
    screen: 'play',
    levelIndex: 0,
    find: ['sun-size', 'lighthouse-stripe', 'sail-color', 'lit-window'],
    elapsedMs: 38000,
  },
  // Level select with painted thumbnails and progress stars.
  levels: {
    screen: 'menu',
    progress: { 0: 3, 1: 2, 2: 3 },
    unlocked: 4,
  },
  // Observatory Hill late-game with a hint pulsing on the owl.
  night: {
    screen: 'play',
    levelIndex: 5,
    find: ['moon-phase', 'planet-color', 'tent-color', 'campfire-size', 'extra-star', 'observatory-window'],
    elapsedMs: 86000,
    hint: 'missing-owl',
  },
  // Level-complete celebration over the market.
  complete: {
    screen: 'play',
    levelIndex: 1,
    findAll: true,
    elapsedMs: 32400,
    overlay: 'win',
  },
};
