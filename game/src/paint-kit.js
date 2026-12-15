// Postcard Pairs — paint kit: reusable flat-illustration shapes.
// Every scene is drawn from these pieces; no image assets anywhere.
import { seededRandom } from './config.js';

export function skyGradient(ctx, w, h, stops) {
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  for (const [at, color] of stops) grad.addColorStop(at, color);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
}

export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ring(ctx, x, y, r, color, width = 3) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
}

export function ellipse(ctx, x, y, rx, ry, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function rect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

export function roundRect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 3) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function cloud(ctx, x, y, scale, color) {
  ellipse(ctx, x, y, 42 * scale, 17 * scale, color);
  ellipse(ctx, x - 28 * scale, y + 5 * scale, 28 * scale, 13 * scale, color);
  ellipse(ctx, x + 30 * scale, y + 5 * scale, 30 * scale, 14 * scale, color);
  ellipse(ctx, x + 2 * scale, y - 11 * scale, 26 * scale, 15 * scale, color);
}

export function bird(ctx, x, y, scale, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.4 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - 7 * scale, y, 7 * scale, Math.PI * 1.15, Math.PI * 1.95);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 7 * scale, y, 7 * scale, Math.PI * 1.05, Math.PI * 1.85);
  ctx.stroke();
}

export function sunDisc(ctx, x, y, r, color, glow) {
  if (glow) circle(ctx, x, y, r * 1.9, glow);
  circle(ctx, x, y, r, color);
}

export function starField(ctx, w, h, seed, count, color) {
  const rand = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const r = 0.8 + rand() * 1.9;
    ctx.globalAlpha = 0.45 + rand() * 0.55;
    circle(ctx, x, y, r, color);
  }
  ctx.globalAlpha = 1;
}

export function sparkle(ctx, x, y, r, color) {
  poly(ctx, [
    [x, y - r], [x + r * 0.28, y - r * 0.28], [x + r, y],
    [x + r * 0.28, y + r * 0.28], [x, y + r], [x - r * 0.28, y + r * 0.28],
    [x - r, y], [x - r * 0.28, y - r * 0.28],
  ], color);
}

export function tree(ctx, x, y, scale, leaf, leafDark, trunk = '#7a4a2b') {
  rect(ctx, x - 5 * scale, y - 46 * scale, 10 * scale, 48 * scale, trunk);
  circle(ctx, x, y - 78 * scale, 34 * scale, leaf);
  circle(ctx, x - 26 * scale, y - 56 * scale, 24 * scale, leafDark);
  circle(ctx, x + 26 * scale, y - 56 * scale, 24 * scale, leaf);
  circle(ctx, x + 4 * scale, y - 98 * scale, 22 * scale, leafDark);
}

export function pineTree(ctx, x, y, scale, color, dark) {
  rect(ctx, x - 4 * scale, y - 26 * scale, 8 * scale, 28 * scale, '#6b4226');
  poly(ctx, [[x, y - 128 * scale], [x - 24 * scale, y - 74 * scale], [x + 24 * scale, y - 74 * scale]], dark);
  poly(ctx, [[x, y - 104 * scale], [x - 30 * scale, y - 44 * scale], [x + 30 * scale, y - 44 * scale]], color);
  poly(ctx, [[x, y - 76 * scale], [x - 36 * scale, y - 12 * scale], [x + 36 * scale, y - 12 * scale]], dark);
}

export function lampPost(ctx, x, y, scale, glowColor, lit = true) {
  line(ctx, x, y, x, y - 92 * scale, '#33404f', 5 * scale);
  line(ctx, x - 14 * scale, y, x + 14 * scale, y, '#33404f', 5 * scale);
  if (lit) circle(ctx, x, y - 104 * scale, 26 * scale, glowColor);
  circle(ctx, x, y - 104 * scale, 11 * scale, lit ? '#ffe9a8' : '#9fb3c4');
  poly(ctx, [[x - 15 * scale, y - 112 * scale], [x + 15 * scale, y - 112 * scale], [x, y - 130 * scale]], '#33404f');
}

export function bunting(ctx, x1, y1, x2, y2, sag, colors, flags = 9) {
  ctx.strokeStyle = 'rgba(43,35,64,0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.stroke();
  for (let i = 0; i < flags; i++) {
    const t = (i + 0.5) / flags;
    const mx = (x1 + x2) / 2;
    const my = Math.max(y1, y2) + sag;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * my + t * t * y2;
    poly(ctx, [[px - 9, py], [px + 9, py], [px, py + 20]], colors[i % colors.length]);
  }
}

export function windowPane(ctx, x, y, w, h, lit, frame = '#ffffff') {
  rect(ctx, x - 3, y - 3, w + 6, h + 6, frame);
  rect(ctx, x, y, w, h, lit ? '#ffd97a' : '#7fb6c9');
  line(ctx, x + w / 2, y, x + w / 2, y + h, frame, 3);
  line(ctx, x, y + h / 2, x + w, y + h / 2, frame, 3);
}

export function house(ctx, x, y, w, h, wall, roof) {
  rect(ctx, x, y - h, w, h, wall);
  poly(ctx, [[x - 10, y - h], [x + w + 10, y - h], [x + w / 2, y - h - w * 0.42]], roof);
  rect(ctx, x + w / 2 - 13, y - 52, 26, 52, '#6b4226');
  circle(ctx, x + w / 2 + 7, y - 26, 3, '#f2b33d');
}

export function boat(ctx, x, y, scale, hull, sail) {
  poly(ctx, [[x - 44 * scale, y], [x + 44 * scale, y], [x + 30 * scale, y + 20 * scale], [x - 30 * scale, y + 20 * scale]], hull);
  line(ctx, x, y, x, y - 78 * scale, '#5d4030', 4 * scale);
  poly(ctx, [[x + 4 * scale, y - 76 * scale], [x + 4 * scale, y - 8 * scale], [x + 38 * scale, y - 8 * scale]], sail);
  poly(ctx, [[x - 4 * scale, y - 66 * scale], [x - 4 * scale, y - 8 * scale], [x - 30 * scale, y - 8 * scale]], sail);
}

export function flower(ctx, x, y, scale, petal, center = '#f2b33d') {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circle(ctx, x + Math.cos(a) * 8 * scale, y + Math.sin(a) * 8 * scale, 6.5 * scale, petal);
  }
  circle(ctx, x, y, 5 * scale, center);
}

export function cat(ctx, x, y, scale, fur) {
  ellipse(ctx, x, y, 22 * scale, 13 * scale, fur);
  circle(ctx, x + 20 * scale, y - 10 * scale, 11 * scale, fur);
  poly(ctx, [[x + 12 * scale, y - 18 * scale], [x + 16 * scale, y - 30 * scale], [x + 20 * scale, y - 18 * scale]], fur);
  poly(ctx, [[x + 22 * scale, y - 19 * scale], [x + 27 * scale, y - 30 * scale], [x + 30 * scale, y - 17 * scale]], fur);
  ctx.strokeStyle = fur;
  ctx.lineWidth = 5 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - 24 * scale, y - 8 * scale, 13 * scale, Math.PI * 0.4, Math.PI * 1.5);
  ctx.stroke();
  circle(ctx, x + 24 * scale, y - 11 * scale, 1.8 * scale, '#2b2340');
}

export function person(ctx, x, y, scale, coat, hat) {
  line(ctx, x, y - 34 * scale, x - 9 * scale, y, '#33404f', 6 * scale);
  line(ctx, x, y - 34 * scale, x + 10 * scale, y, '#33404f', 6 * scale);
  roundRect(ctx, x - 12 * scale, y - 72 * scale, 24 * scale, 42 * scale, 9 * scale, coat);
  circle(ctx, x, y - 84 * scale, 12 * scale, '#f2c49b');
  ellipse(ctx, x, y - 93 * scale, 17 * scale, 5 * scale, hat);
  rect(ctx, x - 10 * scale, y - 106 * scale, 20 * scale, 13 * scale, hat);
}

export function awning(ctx, x, y, w, colorA, colorB, stripes = 7) {
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    const c = i % 2 === 0 ? colorA : colorB;
    poly(ctx, [
      [x + i * sw, y], [x + (i + 1) * sw, y],
      [x + (i + 1) * sw + 6, y + 30], [x + i * sw + 6, y + 30],
    ], c);
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(x + i * sw + sw / 2 + 6, y + 30, sw / 2, 0, Math.PI);
    ctx.fill();
  }
}

export function crate(ctx, x, y, w, h, wood, fruitColors, seed) {
  rect(ctx, x, y, w, h, wood);
  line(ctx, x, y + h / 3, x + w, y + h / 3, 'rgba(0,0,0,0.18)', 3);
  line(ctx, x, y + (2 * h) / 3, x + w, y + (2 * h) / 3, 'rgba(0,0,0,0.18)', 3);
  const rand = seededRandom(seed);
  const cols = Math.max(3, Math.floor(w / 20));
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < 2; j++) {
      circle(ctx, x + 12 + i * ((w - 24) / Math.max(1, cols - 1)) + (rand() - 0.5) * 4,
        y - 4 - j * 13, 9, fruitColors[Math.floor(rand() * fruitColors.length)]);
    }
  }
}

export function waveLines(ctx, w, yStart, rows, color, seed) {
  const rand = seededRandom(seed);
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (let row = 0; row < rows; row++) {
    const y = yStart + row * 26;
    for (let i = 0; i < 7; i++) {
      const x = 20 + rand() * (w - 90);
      const len = 26 + rand() * 30;
      ctx.globalAlpha = 0.35 + rand() * 0.4;
      ctx.beginPath();
      ctx.arc(x, y, len / 2, Math.PI * 1.08, Math.PI * 1.92);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
}
