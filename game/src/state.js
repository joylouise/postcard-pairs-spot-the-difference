// Postcard Pairs — pure game state: guessing, hints, score, stars, winning.
// No DOM here, so the rules can be tested headlessly in Node.
import {
  SCORE_FIND, SCORE_COMBO_STEP, COMBO_WINDOW_MS,
  SCORE_MISS, SCORE_HINT, HINTS_PER_LEVEL,
} from './config.js';

export function createGame(level, nowMs = 0) {
  return {
    level,
    found: new Set(),
    mistakes: 0,
    hintsLeft: HINTS_PER_LEVEL,
    hintsUsed: 0,
    score: 0,
    combo: 0,
    bestCombo: 0,
    lastFindAt: null,
    startedAt: nowMs,
    finishedAt: null,
    elapsedMs: 0,
    won: false,
    lastGuess: null,
  };
}

export function remainingCount(game) {
  return game.level.differences.length - game.found.size;
}

export function foundCount(game) {
  return game.found.size;
}

// The unfound difference whose zone contains (x, y), nearest first, or null.
export function differenceAt(game, x, y) {
  let best = null;
  let bestDist = Infinity;
  for (const diff of game.level.differences) {
    if (game.found.has(diff.id)) continue;
    const dist = Math.hypot(x - diff.x, y - diff.y);
    if (dist <= diff.r && dist < bestDist) {
      best = diff;
      bestDist = dist;
    }
  }
  return best;
}

// A click on an already-found difference is a gentle no-op, not a mistake.
export function alreadyFoundAt(game, x, y) {
  for (const diff of game.level.differences) {
    if (!game.found.has(diff.id)) continue;
    if (Math.hypot(x - diff.x, y - diff.y) <= diff.r) return diff;
  }
  return null;
}

export function markFound(game, diff, nowMs) {
  game.found.add(diff.id);
  const quick = game.lastFindAt !== null && nowMs - game.lastFindAt <= COMBO_WINDOW_MS;
  game.combo = quick ? game.combo + 1 : 0;
  game.bestCombo = Math.max(game.bestCombo, game.combo);
  game.lastFindAt = nowMs;
  const gained = SCORE_FIND + SCORE_COMBO_STEP * Math.min(game.combo, 4);
  game.score += gained;
  if (remainingCount(game) === 0) {
    game.won = true;
    game.finishedAt = nowMs;
    game.elapsedMs = nowMs - game.startedAt;
    game.score += timeBonus(game);
  }
  return gained;
}

export function guess(game, x, y, nowMs) {
  if (game.won) return { result: 'done' };
  const hit = differenceAt(game, x, y);
  if (hit) {
    const gained = markFound(game, hit, nowMs);
    game.lastGuess = { result: 'found', diff: hit, x, y, at: nowMs };
    return { result: 'found', diff: hit, gained, won: game.won };
  }
  const again = alreadyFoundAt(game, x, y);
  if (again) {
    game.lastGuess = { result: 'already', diff: again, x, y, at: nowMs };
    return { result: 'already', diff: again };
  }
  game.mistakes += 1;
  game.combo = 0;
  game.score = Math.max(0, game.score + SCORE_MISS);
  game.lastGuess = { result: 'miss', x, y, at: nowMs };
  return { result: 'miss', mistakes: game.mistakes };
}

// Spend a hint: reveals one unfound difference (the one nearest the middle
// of the scene, so the pulse is easy to see). Returns it, or null.
export function useHint(game) {
  if (game.won || game.hintsLeft <= 0) return null;
  const unfound = game.level.differences.filter((d) => !game.found.has(d.id));
  if (unfound.length === 0) return null;
  unfound.sort((a, b) =>
    Math.hypot(a.x - 300, a.y - 270) - Math.hypot(b.x - 300, b.y - 270));
  game.hintsLeft -= 1;
  game.hintsUsed += 1;
  game.score = Math.max(0, game.score + SCORE_HINT);
  return unfound[0];
}

export function elapsedSeconds(game, nowMs) {
  const end = game.won ? game.finishedAt : nowMs;
  return Math.max(0, (end - game.startedAt) / 1000);
}

// Finishing under par earns up to 1500 bonus points, fading to zero at 2x par.
export function timeBonus(game) {
  const seconds = game.elapsedMs / 1000;
  const par = game.level.parSeconds;
  if (seconds >= par * 2) return 0;
  return Math.round(1500 * (1 - Math.max(0, seconds - par) / par));
}

export function starsFor(game) {
  if (!game.won) return 0;
  let stars = 3;
  if (game.mistakes >= 3 || game.hintsUsed >= 2) stars -= 1;
  if (game.mistakes >= 6 || game.hintsUsed >= 3 ||
      game.elapsedMs / 1000 > game.level.parSeconds * 1.8) stars -= 1;
  return Math.max(1, stars);
}

export function parFraction(game, nowMs) {
  return elapsedSeconds(game, nowMs) / game.level.parSeconds;
}
