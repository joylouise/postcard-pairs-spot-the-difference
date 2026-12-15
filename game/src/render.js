// Postcard Pairs — rendering: pre-painted postcards, found markers,
// sparkle particles, hint pulse, miss flash, magnifier and keyboard reticle.
import { SCENE_W, SCENE_H, PALETTE } from './config.js';
import { sparkle } from './paint-kit.js';

// Paint one copy of a level into an offscreen canvas. The left postcard is
// the original (empty variant); the right carries every difference.
export function paintPostcard(level, variant) {
  const canvas = document.createElement('canvas');
  canvas.width = SCENE_W;
  canvas.height = SCENE_H;
  level.paint(canvas.getContext('2d'), variant);
  return canvas;
}

export function allDifferencesVariant(level) {
  return new Set(level.differences.map((d) => d.id));
}

export function drawFoundMarker(ctx, diff, ageMs) {
  const pop = ageMs < 350 ? 1 + 0.45 * Math.sin((ageMs / 350) * Math.PI) : 1;
  const r = Math.min(diff.r, 44) * pop;
  ctx.save();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = PALETTE.coral;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
  ctx.stroke();
  // check badge at the ring's top-right
  const bx = diff.x + r * 0.72;
  const by = diff.y - r * 0.72;
  ctx.fillStyle = PALETTE.coral;
  ctx.beginPath();
  ctx.arc(bx, by, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3.4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(bx - 5.5, by + 0.5);
  ctx.lineTo(bx - 1.5, by + 4.5);
  ctx.lineTo(bx + 6, by - 4.5);
  ctx.stroke();
  ctx.restore();
}

export function drawHintPulse(ctx, diff, nowMs) {
  const phase = (nowMs % 1100) / 1100;
  for (let i = 0; i < 2; i++) {
    const p = (phase + i * 0.5) % 1;
    ctx.save();
    ctx.globalAlpha = 0.85 * (1 - p);
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, 18 + p * 46, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
  sparkle(ctx, diff.x, diff.y - 34, 11, PALETTE.gold);
}

export function drawMissFlash(ctx, x, y, ageMs) {
  if (ageMs > 650) return;
  const fade = 1 - ageMs / 650;
  ctx.save();
  ctx.globalAlpha = fade;
  ctx.strokeStyle = '#e23b3b';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  const s = 15;
  ctx.beginPath();
  ctx.moveTo(x - s, y - s);
  ctx.lineTo(x + s, y + s);
  ctx.moveTo(x + s, y - s);
  ctx.lineTo(x - s, y + s);
  ctx.stroke();
  ctx.restore();
}

export function drawReticle(ctx, x, y, nowMs) {
  const r = 26 + Math.sin(nowMs / 220) * 3;
  ctx.save();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = PALETTE.teal;
  ctx.lineWidth = 3.4;
  ctx.setLineDash([9, 7]);
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = PALETTE.teal;
  ctx.beginPath();
  ctx.arc(x, y, 3.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Circular magnifier: redraws the postcard region under the cursor at 2x.
export function drawMagnifier(ctx, source, x, y) {
  const lensR = 74;
  const zoom = 2;
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, lensR, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x - lensR, y - lensR, lensR * 2, lensR * 2);
  ctx.drawImage(
    source,
    x - lensR / zoom, y - lensR / zoom, (lensR * 2) / zoom, (lensR * 2) / zoom,
    x - lensR, y - lensR, lensR * 2, lensR * 2,
  );
  ctx.restore();
  ctx.save();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(x, y, lensR, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.arc(x, y, lensR, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + lensR * 0.72, y + lensR * 0.72);
  ctx.lineTo(x + lensR * 1.12, y + lensR * 1.12);
  ctx.stroke();
  ctx.restore();
}

export class ParticleBurst {
  constructor(x, y, colors) {
    this.parts = [];
    for (let i = 0; i < 26; i++) {
      const angle = (i / 26) * Math.PI * 2 + (i % 5) * 0.13;
      const speed = 60 + (i % 7) * 22;
      this.parts.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 46,
        life: 0,
        maxLife: 620 + (i % 6) * 90,
        color: colors[i % colors.length],
        size: 4 + (i % 4) * 1.8,
      });
    }
  }

  step(dtMs) {
    for (const p of this.parts) {
      p.life += dtMs;
      p.x += (p.vx * dtMs) / 1000;
      p.y += (p.vy * dtMs) / 1000;
      p.vy += (260 * dtMs) / 1000;
    }
    return this.parts.some((p) => p.life < p.maxLife);
  }

  draw(ctx) {
    for (const p of this.parts) {
      if (p.life >= p.maxLife) continue;
      ctx.save();
      ctx.globalAlpha = 1 - p.life / p.maxLife;
      sparkle(ctx, p.x, p.y, p.size, p.color);
      ctx.restore();
    }
  }
}

// One panel frame: postcard image, shake offset, markers and overlays.
export function drawPanel(ctx, view) {
  const { image, game, nowMs, shakeUntil, miss, hintDiff, hover, reticle, bursts } = view;
  ctx.clearRect(0, 0, SCENE_W, SCENE_H);
  ctx.save();
  if (nowMs < shakeUntil) {
    const t = (shakeUntil - nowMs) / 320;
    ctx.translate(Math.sin(nowMs / 16) * 7 * t, 0);
  }
  ctx.drawImage(image, 0, 0);
  if (hintDiff) drawHintPulse(ctx, hintDiff, nowMs);
  for (const diff of game.level.differences) {
    if (!game.found.has(diff.id)) continue;
    const age = view.foundAt.get(diff.id) === undefined
      ? 9999
      : nowMs - view.foundAt.get(diff.id);
    drawFoundMarker(ctx, diff, age);
  }
  for (const burst of bursts) burst.draw(ctx);
  if (miss) drawMissFlash(ctx, miss.x, miss.y, nowMs - miss.at);
  if (hover) drawMagnifier(ctx, image, hover.x, hover.y);
  if (reticle) drawReticle(ctx, reticle.x, reticle.y, nowMs);
  ctx.restore();
}
