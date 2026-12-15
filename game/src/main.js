// Postcard Pairs — app shell: screens, HUD, overlays, progress, shot modes.
// The rules live in state.js, the paintings in scenes-*.js, drawing in
// render.js; this file wires them to the page.
import { LEVELS, totalDifferences } from './levels.js';
import {
  createGame, guess, useHint, remainingCount, foundCount,
  elapsedSeconds, starsFor, parFraction,
} from './state.js';
import { paintPostcard, allDifferencesVariant, drawPanel, ParticleBurst } from './render.js';
import { bindPanel, moveReticle } from './input.js';
import {
  playFind, playMiss, playHint, playClick, playWin, playCampaign,
  setMuted, isMuted,
} from './audio.js';
import { formatClock, clamp } from './config.js';
import { shotMode, preFind, SHOT_PLANS } from './shots.js';

const $ = (id) => document.getElementById(id);
const els = {
  hud: $('hud'), counter: $('counter-text'), remain: $('remain-text'),
  timer: $('timer-text'), par: $('par-text'), parFill: $('par-fill'),
  score: $('score-text'), mistakes: $('mistake-text'),
  hintBtn: $('hint-btn'), hintCount: $('hint-count'),
  pauseBtn: $('pause-btn'), muteBtn: $('mute-btn'), menuBtn: $('menu-btn'),
  menuScreen: $('menu-screen'), playScreen: $('play-screen'),
  levelGrid: $('level-grid'), menuProgress: $('menu-progress'),
  levelName: $('level-name'), levelPlace: $('level-place'),
  message: $('level-message'), checklist: $('checklist'),
  left: $('panel-left'), right: $('panel-right'),
  overlay: $('overlay'), overlayTitle: $('overlay-title'),
  overlayBody: $('overlay-body'), overlayActions: $('overlay-actions'),
};

const CONFETTI = ['#ff6b57', '#f2b33d', '#1f8a8a', '#ff8fab', '#7fb069'];

const app = {
  screen: 'menu',
  levelIndex: 0,
  game: null,
  leftImage: null,
  rightImage: null,
  foundAt: new Map(),
  bursts: { left: [], right: [] },
  miss: null,
  hintDiff: null,
  hintUntil: 0,
  shakeUntil: 0,
  hover: { left: null, right: null },
  reticle: null,
  reticleSide: 'right',
  paused: false,
  pausedAt: 0,
  progress: loadProgress(),
  shot: shotMode(),
  frozenNow: null,
};

function loadProgress() {
  try {
    const raw = window.localStorage.getItem('postcard-pairs-progress');
    if (raw) return JSON.parse(raw);
  } catch { /* private mode: play without saving */ }
  return { stars: {}, unlocked: 1, bestScore: {} };
}

function saveProgress() {
  try {
    window.localStorage.setItem('postcard-pairs-progress', JSON.stringify(app.progress));
  } catch { /* ignore */ }
}

function now() {
  return app.frozenNow ?? performance.now();
}

function starsHtml(stars, cls = 'stars') {
  let html = '<span class="' + cls + '">';
  for (let i = 1; i <= 3; i++) {
    html += i <= stars ? '★' : '<span class="dim">★</span>';
  }
  return html + '</span>';
}

// ---------- menu ----------
function showMenu() {
  app.screen = 'menu';
  app.game = null;
  els.menuScreen.hidden = false;
  els.playScreen.hidden = true;
  els.hud.hidden = true;
  hideOverlay();
  renderMenu();
}

function renderMenu() {
  const earned = Object.values(app.progress.stars).reduce((a, b) => a + b, 0);
  const cleared = Object.keys(app.progress.stars).length;
  els.menuProgress.textContent = cleared === 0
    ? 'Postcard 1 is ready — ' + totalDifferences() + ' differences hide across the set.'
    : 'Cleared ' + cleared + ' of ' + LEVELS.length + ' postcards · ' +
      earned + ' of ' + LEVELS.length * 3 + ' stars earned.';
  els.levelGrid.innerHTML = '';
  LEVELS.forEach((level, index) => {
    const locked = index >= app.progress.unlocked;
    const card = document.createElement('button');
    card.className = 'level-card';
    card.type = 'button';
    card.disabled = locked;
    const thumb = paintPostcard(level, new Set());
    const stars = app.progress.stars[level.id] ?? 0;
    const foot = locked
      ? '<span>Locked</span><span>clear the previous postcard</span>'
      : '<span>' + level.differences.length + ' differences · par ' +
        formatClock(level.parSeconds) + '</span>' + starsHtml(stars);
    card.innerHTML =
      '<h3>' + (index + 1) + '. ' + level.name + '</h3>' +
      '<p>' + level.place + '</p>' +
      '<div class="card-foot">' + foot + '</div>';
    card.prepend(thumb);
    card.addEventListener('click', () => { playClick(); startLevel(index); });
    els.levelGrid.appendChild(card);
  });
}

// ---------- play ----------
function startLevel(index, shotPlan = null) {
  app.screen = 'play';
  app.levelIndex = index;
  const level = LEVELS[index];
  const startedAt = shotPlan ? 100000 : performance.now();
  app.game = createGame(level, startedAt);
  app.leftImage = paintPostcard(level, new Set());
  app.rightImage = paintPostcard(level, allDifferencesVariant(level));
  app.foundAt = new Map();
  app.bursts = { left: [], right: [] };
  app.miss = null;
  app.hintDiff = null;
  app.hover = { left: null, right: null };
  app.reticle = null;
  app.paused = false;
  els.menuScreen.hidden = true;
  els.playScreen.hidden = false;
  els.hud.hidden = false;
  hideOverlay();
  els.levelName.textContent = level.name;
  els.levelPlace.textContent = level.place;
  els.par.textContent = 'par ' + formatClock(level.parSeconds);
  setMessage('Find all ' + level.differences.length +
    ' differences — click either postcard.');
  buildChecklist();
  updateHud();
}

function buildChecklist() {
  els.checklist.innerHTML = '';
  for (const diff of app.game.level.differences) {
    const li = document.createElement('li');
    li.id = 'check-' + diff.id;
    li.textContent = '?';
    els.checklist.appendChild(li);
  }
}

function setMessage(text) {
  els.message.textContent = text;
}

function updateHud() {
  const game = app.game;
  if (!game) return;
  els.counter.textContent = 'Found ' + foundCount(game) + '/' + game.level.differences.length;
  const remain = remainingCount(game);
  els.remain.textContent = remain === 0 ? 'all found!' :
    remain + (remain === 1 ? ' remains' : ' remain');
  els.score.textContent = game.score.toLocaleString('en-US');
  els.mistakes.textContent = 'score · ' + game.mistakes +
    (game.mistakes === 1 ? ' miss' : ' misses') +
    (game.combo > 0 ? ' · combo ×' + (game.combo + 1) : '');
  els.hintCount.textContent = '×' + game.hintsLeft;
  els.hintBtn.disabled = game.hintsLeft <= 0 || game.won;
}

function onPick(side, point) {
  const game = app.game;
  if (!game || app.paused || game.won) return;
  const at = now();
  const result = guess(game, point.x, point.y, at);
  if (result.result === 'found') {
    app.foundAt.set(result.diff.id, at);
    for (const s of ['left', 'right']) {
      app.bursts[s].push(new ParticleBurst(result.diff.x, result.diff.y, CONFETTI));
    }
    if (app.hintDiff && app.hintDiff.id === result.diff.id) app.hintDiff = null;
    const li = $('check-' + result.diff.id);
    if (li) { li.className = 'found'; li.textContent = '✓ ' + result.diff.label; }
    playFind(game.combo);
    setMessage('✓ ' + result.diff.label + ' (+' + result.gained + ')' +
      (remainingCount(game) > 0 ? ' — ' + remainingCount(game) + ' to go.' : ''));
    if (result.won) onWin();
  } else if (result.result === 'already') {
    setMessage('Already ringed: ' + result.diff.label + '.');
    playClick();
  } else if (result.result === 'miss') {
    app.miss = { x: point.x, y: point.y, side, at };
    app.shakeUntil = at + 320;
    playMiss();
    setMessage('Not there — the postcards agree at that spot. (−150)');
  }
  updateHud();
}

function onHint() {
  const game = app.game;
  if (!game || app.paused || game.won) return;
  const diff = useHint(game);
  if (!diff) {
    setMessage('No hints left on this postcard.');
    return;
  }
  app.hintDiff = diff;
  app.hintUntil = now() + 4200;
  playHint();
  setMessage('Hint: watch the golden rings… (−300)');
  updateHud();
}

function onWin() {
  const game = app.game;
  const level = game.level;
  const stars = starsFor(game);
  const previous = app.progress.stars[level.id] ?? 0;
  app.progress.stars[level.id] = Math.max(previous, stars);
  app.progress.bestScore[level.id] = Math.max(app.progress.bestScore[level.id] ?? 0, game.score);
  app.progress.unlocked = Math.max(app.progress.unlocked,
    Math.min(LEVELS.length, app.levelIndex + 2));
  saveProgress();
  const last = app.levelIndex === LEVELS.length - 1;
  const campaignDone = Object.keys(app.progress.stars).length === LEVELS.length;
  if (campaignDone && last) playCampaign(); else playWin();
  const seconds = Math.round(elapsedSeconds(game, now()));
  const body =
    starsHtml(stars, 'big-stars') +
    '<p>Every difference on <b>' + level.name + '</b> found.</p>' +
    '<table>' +
    '<tr><td>Time</td><td>' + formatClock(seconds) + ' (par ' + formatClock(level.parSeconds) + ')</td></tr>' +
    '<tr><td>Misses</td><td>' + game.mistakes + '</td></tr>' +
    '<tr><td>Hints used</td><td>' + game.hintsUsed + '</td></tr>' +
    '<tr><td>Best combo</td><td>×' + (game.bestCombo + 1) + '</td></tr>' +
    '<tr><td>Score</td><td>' + game.score.toLocaleString('en-US') + '</td></tr>' +
    '</table>' +
    (campaignDone
      ? '<p><b>All six postcards cleared!</b> The set is yours — replay any card to chase three stars.</p>'
      : '');
  const actions = [];
  if (!last) {
    actions.push({
      label: 'Next postcard →', primary: true,
      run: () => startLevel(app.levelIndex + 1),
    });
  }
  actions.push({ label: 'Replay', run: () => startLevel(app.levelIndex) });
  actions.push({ label: 'All postcards', run: showMenu });
  showOverlay(campaignDone && last ? 'Set complete!' : 'Postcard cleared!', body, actions);
}

function showOverlay(title, bodyHtml, actions) {
  els.overlayTitle.textContent = title;
  els.overlayBody.innerHTML = bodyHtml;
  els.overlayActions.innerHTML = '';
  for (const action of actions) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pill-btn' + (action.primary ? ' primary' : '');
    btn.textContent = action.label;
    btn.addEventListener('click', () => { playClick(); action.run(); });
    els.overlayActions.appendChild(btn);
  }
  els.overlay.hidden = false;
}

function hideOverlay() {
  els.overlay.hidden = true;
  app.paused = false;
}

function togglePause() {
  if (!app.game || app.game.won) return;
  if (app.paused) {
    app.game.startedAt += performance.now() - app.pausedAt;
    hideOverlay();
    return;
  }
  app.paused = true;
  app.pausedAt = performance.now();
  showOverlay('Paused',
    '<p>The postcards will wait. Found <b>' + foundCount(app.game) + ' of ' +
    app.game.level.differences.length + '</b>, ' + remainingCount(app.game) +
    ' still hiding.</p>' +
    '<p>Click either picture to mark a difference. Hover for the magnifier; ' +
    'arrows + Enter hunt by keyboard; H spends a hint.</p>',
    [
      { label: 'Keep hunting', primary: true, run: togglePause },
      { label: 'Restart postcard', run: () => startLevel(app.levelIndex) },
      { label: 'All postcards', run: showMenu },
    ]);
}

// ---------- frame loop ----------
let lastFrame = performance.now();
function frame() {
  requestAnimationFrame(frame);
  const at = now();
  const dt = Math.min(50, at - lastFrame);
  lastFrame = at;
  if (app.screen !== 'play' || !app.game) return;
  const game = app.game;
  if (!app.paused && !game.won) {
    els.timer.textContent = formatClock(elapsedSeconds(game, at));
    els.parFill.style.width = clamp(parFraction(game, at) * 50, 0, 100) + '%';
  }
  if (app.hintDiff && at > app.hintUntil) app.hintDiff = null;
  for (const side of ['left', 'right']) {
    app.bursts[side] = app.bursts[side].filter((b) => b.step(dt));
    const canvas = side === 'left' ? els.left : els.right;
    drawPanel(canvas.getContext('2d'), {
      image: side === 'left' ? app.leftImage : app.rightImage,
      game,
      nowMs: at,
      foundAt: app.foundAt,
      shakeUntil: app.shakeUntil,
      miss: app.miss && app.miss.side === side ? app.miss : null,
      hintDiff: app.hintDiff,
      hover: app.paused ? null : app.hover[side],
      reticle: app.reticle && app.reticleSide === side ? app.reticle : null,
      bursts: app.bursts[side],
    });
  }
}

// ---------- wiring ----------
bindPanel(els.left, 'left', {
  onHover: (side, point) => { app.hover[side] = point; },
  onPick,
});
bindPanel(els.right, 'right', {
  onHover: (side, point) => { app.hover[side] = point; },
  onPick,
});
els.hintBtn.addEventListener('click', onHint);
els.pauseBtn.addEventListener('click', () => { playClick(); togglePause(); });
els.menuBtn.addEventListener('click', () => { playClick(); showMenu(); });
els.muteBtn.addEventListener('click', () => {
  setMuted(!isMuted());
  els.muteBtn.textContent = isMuted() ? 'Sound off' : 'Sound on';
  if (!isMuted()) playClick();
});

window.addEventListener('keydown', (event) => {
  const key = event.key;
  if (key === 'm' || key === 'M') { els.muteBtn.click(); return; }
  if (app.screen !== 'play' || !app.game) return;
  if (key === 'p' || key === 'P' || key === 'Escape') { togglePause(); return; }
  if (app.paused) return;
  if (key === 'h' || key === 'H') { onHint(); return; }
  if (key === 'Tab') {
    event.preventDefault();
    app.reticleSide = app.reticleSide === 'left' ? 'right' : 'left';
    if (!app.reticle) app.reticle = { x: 300, y: 270 };
    return;
  }
  if (!app.reticle) app.reticle = { x: 300, y: 270 };
  if (moveReticle(app.reticle, key, event.shiftKey)) {
    event.preventDefault();
    app.hover.left = app.hover.right = null;
    return;
  }
  if (key === 'Enter' || key === ' ') {
    event.preventDefault();
    onPick(app.reticleSide, { ...app.reticle });
  }
});

// ---------- boot / screenshot plans ----------
function applyShot(plan) {
  if (plan.screen === 'menu') {
    app.progress = { stars: {}, unlocked: plan.unlocked, bestScore: {} };
    for (const [index, stars] of Object.entries(plan.progress)) {
      app.progress.stars[LEVELS[Number(index)].id] = stars;
    }
    showMenu();
    app.frozenNow = 100000;
    return;
  }
  startLevel(plan.levelIndex, plan);
  const game = app.game;
  const findIds = plan.findAll
    ? game.level.differences.map((d) => d.id)
    : plan.find;
  const startedAt = 100000;
  preFind(game, findIds, startedAt + 3000);
  for (const id of findIds) app.foundAt.set(id, startedAt);
  for (const diff of game.level.differences) {
    if (!game.found.has(diff.id)) continue;
    const li = $('check-' + diff.id);
    if (li) { li.className = 'found'; li.textContent = '✓ ' + diff.label; }
  }
  app.frozenNow = startedAt + plan.elapsedMs;
  if (plan.hint) {
    app.hintDiff = game.level.differences.find((d) => d.id === plan.hint);
    app.hintUntil = app.frozenNow + 60000;
    game.hintsLeft -= 1;
    game.hintsUsed += 1;
  }
  if (plan.hover) app.hover[plan.hover.side] = { x: plan.hover.x, y: plan.hover.y };
  els.timer.textContent = formatClock(plan.elapsedMs / 1000);
  els.parFill.style.width = clamp((plan.elapsedMs / 1000 / game.level.parSeconds) * 50, 0, 100) + '%';
  const remain = remainingCount(game);
  setMessage(remain > 0
    ? '✓ ' + foundCount(game) + ' ringed — ' + remain + ' still hiding. Keep comparing!'
    : 'Every difference found!');
  updateHud();
  if (plan.overlay === 'win') onWin();
}

const plan = app.shot ? SHOT_PLANS[app.shot] : null;
if (plan) applyShot(plan);
else showMenu();
requestAnimationFrame(frame);
