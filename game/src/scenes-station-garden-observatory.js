// Postcard Pairs — scene painters, part two: station, conservatory, observatory.
// Same contract as part one: variant set switches differences on the right copy.
import {
  skyGradient, circle, ring, ellipse, rect, roundRect, poly, line, cloud,
  bird, sparkle, tree, pineTree, lampPost, windowPane, flower, cat, person,
  starField,
} from './paint-kit.js';
import { seededRandom } from './config.js';

function trainCar(ctx, x, y, body, roof) {
  roundRect(ctx, x, y, 118, 64, 8, body);
  rect(ctx, x - 4, y - 12, 126, 14, roof);
  for (let i = 0; i < 4; i++) windowPane(ctx, x + 12 + i * 28, y + 14, 18, 24, i % 2 === 0, '#33404f');
  circle(ctx, x + 26, y + 74, 13, '#33404f');
  circle(ctx, x + 92, y + 74, 13, '#33404f');
  circle(ctx, x + 26, y + 74, 5, '#8d99ae');
  circle(ctx, x + 92, y + 74, 5, '#8d99ae');
}

export function paintPinewoodStation(ctx, v) {
  skyGradient(ctx, 600, 540, [[0, '#9fd9ee'], [0.6, '#dff4fb'], [1, '#fff0d0']]);
  cloud(ctx, 120, 62, 0.9, 'rgba(255,255,255,0.92)');
  cloud(ctx, 452, 84, 0.75, 'rgba(255,255,255,0.88)');
  // mountains with snow caps
  poly(ctx, [[-20, 300], [130, 120], [280, 300]], '#7a9bb5');
  if (!v.has('snow-cap')) {
    poly(ctx, [[92, 168], [130, 120], [168, 168], [146, 156], [130, 172], [112, 156]], '#ffffff');
  }
  poly(ctx, [[210, 300], [380, 96], [550, 300]], '#6487a3');
  poly(ctx, [[336, 150], [380, 96], [424, 150], [398, 136], [380, 154], [360, 136]], '#ffffff');
  poly(ctx, [[440, 300], [560, 170], [640, 300]], '#7a9bb5');
  // pine forest band
  const pines = [24, 66, 108, 150, 470, 512, 554];
  for (const x of pines) {
    if (v.has('missing-pine') && x === 512) continue;
    pineTree(ctx, x, 336, 0.92, '#2f6b4f', '#24543e');
  }
  pineTree(ctx, 196, 330, 0.7, '#35755a', '#2a5c46');
  pineTree(ctx, 428, 330, 0.7, '#35755a', '#2a5c46');
  // station building with clock tower
  rect(ctx, 216, 252, 168, 108, '#f7ead2');
  poly(ctx, [[204, 252], [396, 252], [300, 206]], '#8a4a3a');
  rect(ctx, 282, 158, 36, 74, '#f2dfc0');
  poly(ctx, [[276, 158], [324, 158], [300, 126]], '#5b3a6e');
  circle(ctx, 300, 188, 19, '#fff7e8');
  ring(ctx, 300, 188, 19, '#33404f', 3);
  const minuteAngle = v.has('clock-time') ? 2.4 : -0.6;
  line(ctx, 300, 188, 300, 176, '#33404f', 3.4);
  line(ctx, 300, 188, 300 + Math.sin(minuteAngle) * 14, 188 - Math.cos(minuteAngle) * 14, '#33404f', 3);
  circle(ctx, 300, 188, 3, '#c75146');
  windowPane(ctx, 236, 282, 26, 38, true);
  windowPane(ctx, 338, 282, 26, 38, v.has('station-window'));
  rect(ctx, 284, 300, 32, 60, '#6b4226');
  roundRect(ctx, 238, 262, 124, 18, 5, '#5d4030');
  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'bold 13px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('PINEWOOD', 300, 275);
  // platform and track
  rect(ctx, 0, 360, 600, 52, '#cbb693');
  rect(ctx, 0, 412, 600, 128, '#8d99ae');
  for (let x = 6; x < 600; x += 34) rect(ctx, x, 470, 22, 8, '#6b4226');
  rect(ctx, 0, 466, 600, 5, '#e8eef2');
  rect(ctx, 0, 486, 600, 5, '#e8eef2');
  // train: locomotive + two cars
  trainCar(ctx, 330, 378, v.has('car-color') ? '#e4574c' : '#1f8a8a', '#33404f');
  trainCar(ctx, 462, 378, '#f2b33d', '#8a5a3b');
  roundRect(ctx, 150, 386, 150, 56, 10, '#37505e');
  rect(ctx, 150, 372, 62, 34, '#2c4250');
  windowPane(ctx, 164, 380, 26, 22, true, '#1c2c36');
  rect(ctx, 262, 356, 22, 34, '#2c4250');
  rect(ctx, 256, 348, 34, 10, '#c75146');
  circle(ctx, 196, 456, 17, '#33404f');
  circle(ctx, 252, 456, 17, '#33404f');
  circle(ctx, 196, 456, 6, '#8d99ae');
  circle(ctx, 252, 456, 6, '#8d99ae');
  poly(ctx, [[138, 442], [164, 442], [150, 466]], '#c75146');
  circle(ctx, 273, 330, 13, 'rgba(255,255,255,0.9)');
  circle(ctx, 288, 310, 17, 'rgba(255,255,255,0.8)');
  if (v.has('extra-smoke')) circle(ctx, 330, 262, 21, 'rgba(255,255,255,0.7)');
  // signal, lamps, people, luggage
  line(ctx, 84, 412, 84, 322, '#33404f', 5);
  roundRect(ctx, 70, 286, 28, 44, 6, '#33404f');
  circle(ctx, 84, 298, 8, v.has('signal-light') ? '#57cc6a' : '#e4574c');
  circle(ctx, 84, 318, 8, v.has('signal-light') ? '#5a6b5a' : '#57cc6a');
  lampPost(ctx, 140, 412, 0.72, 'rgba(255,220,150,0.0)', false);
  lampPost(ctx, 556, 412, 0.72, 'rgba(255,220,150,0.0)', false);
  person(ctx, 116, 414, 0.9, '#5b3a6e', '#e4574c');
  person(ctx, 420, 416, 0.86, '#c75146', '#33404f');
  if (!v.has('missing-suitcase')) {
    roundRect(ctx, 434, 382, 40, 30, 5, '#b5533c');
    line(ctx, 446, 382, 446, 372, '#7a3a2b', 4);
    line(ctx, 462, 382, 462, 372, '#7a3a2b', 4);
    rect(ctx, 434, 394, 40, 6, '#8a4a3a');
  }
  roundRect(ctx, 128, 388, 34, 26, 5, '#1f8a8a');
  rect(ctx, 128, 398, 34, 5, '#146666');
  // bench
  const benchX = v.has('bench-moved') ? 196 : 238;
  rect(ctx, benchX, 392, 64, 8, '#8a5a3b');
  rect(ctx, benchX, 374, 64, 7, '#a06a42');
  rect(ctx, benchX + 6, 400, 7, 14, '#5d4030');
  rect(ctx, benchX + 51, 400, 7, 14, '#5d4030');
  cat(ctx, 60, 404, 0.85, '#3c3550');
  bird(ctx, 520, 60, 0.9, '#4a6b7a');
}

export const PINEWOOD_STATION = {
  id: 'pinewood-station',
  name: 'Pinewood Station',
  place: 'Postcard 4 · Mountain line',
  parSeconds: 105,
  paint: paintPinewoodStation,
  differences: [
    { id: 'clock-time', x: 300, y: 188, r: 40, kind: 'detail', label: 'The station clock jumped' },
    { id: 'missing-pine', x: 512, y: 280, r: 48, kind: 'missing', label: 'A pine tree is missing' },
    { id: 'station-window', x: 351, y: 301, r: 38, kind: 'detail', label: 'A station window lit up' },
    { id: 'extra-smoke', x: 330, y: 262, r: 38, kind: 'extra', label: 'An extra smoke puff rose' },
    { id: 'signal-light', x: 84, y: 308, r: 42, kind: 'color', label: 'The signal turned green' },
    { id: 'car-color', x: 389, y: 410, r: 52, kind: 'color', label: 'A train car turned red' },
    { id: 'missing-suitcase', x: 454, y: 394, r: 42, kind: 'missing', label: 'A suitcase vanished' },
    { id: 'bench-moved', x: 249, y: 392, r: 54, kind: 'moved', label: 'The platform bench slid over' },
    { id: 'snow-cap', x: 130, y: 146, r: 46, kind: 'missing', label: 'The snow cap melted' },
  ],
};

function butterfly(ctx, x, y, scale, color) {
  ellipse(ctx, x - 10 * scale, y - 6 * scale, 11 * scale, 7 * scale, color);
  ellipse(ctx, x + 10 * scale, y - 6 * scale, 11 * scale, 7 * scale, color);
  ellipse(ctx, x - 8 * scale, y + 6 * scale, 8 * scale, 6 * scale, color);
  ellipse(ctx, x + 8 * scale, y + 6 * scale, 8 * scale, 6 * scale, color);
  ellipse(ctx, x, y, 3 * scale, 10 * scale, '#2b2340');
}

export function paintWillowConservatory(ctx, v) {
  skyGradient(ctx, 600, 540, [[0, '#bfe8d8'], [0.55, '#e6f7e3'], [1, '#fdf6d8']]);
  // glass dome
  ctx.fillStyle = 'rgba(170,225,235,0.5)';
  ctx.beginPath();
  ctx.arc(300, 330, 252, Math.PI, Math.PI * 2);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(70,130,140,0.65)';
  ctx.lineWidth = 4;
  for (const r of [252, 196, 140, 84]) {
    ctx.beginPath();
    ctx.arc(300, 330, r, Math.PI, Math.PI * 2);
    ctx.stroke();
  }
  for (let i = 0; i <= 6; i++) {
    const a = Math.PI + (i / 6) * Math.PI;
    line(ctx, 300, 330, 300 + Math.cos(a) * 252, 330 + Math.sin(a) * 252, 'rgba(70,130,140,0.5)', 3);
  }
  if (v.has('dome-pane')) {
    ctx.fillStyle = 'rgba(242,179,61,0.55)';
    ctx.beginPath();
    ctx.arc(300, 330, 252, Math.PI * 1.62, Math.PI * 1.78);
    ctx.arc(300, 330, 196, Math.PI * 1.78, Math.PI * 1.62, true);
    ctx.closePath();
    ctx.fill();
  }
  circle(ctx, 300, 70, 10, '#f2b33d');
  // back trees and willow
  tree(ctx, 84, 372, 1.25, '#4da65a', '#357544');
  tree(ctx, 520, 372, 1.15, '#57b06a', '#3c8a4e');
  ctx.strokeStyle = 'rgba(76,150,90,0.75)';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  for (let i = 0; i < 9; i++) {
    const x = 448 + i * 15;
    ctx.beginPath();
    ctx.moveTo(x, 268);
    ctx.quadraticCurveTo(x - 8, 330, x + 4, 392);
    ctx.stroke();
  }
  // ground, path, pond
  rect(ctx, 0, 392, 600, 148, '#8fce7a');
  ellipse(ctx, 300, 540, 340, 60, '#7cc46a');
  poly(ctx, [[262, 540], [338, 540], [316, 408], [284, 408]], '#f0dfba');
  ellipse(ctx, 138, 472, 118, 44, '#6fc3d8');
  ellipse(ctx, 138, 464, 104, 36, '#8fd4e6');
  ellipse(ctx, 96, 462, 20, 8, '#4da65a');
  ellipse(ctx, 176, 482, 24, 9, '#357544');
  if (!v.has('missing-lotus')) flower(ctx, 138, 458, 1.1, '#ff8fab');
  flower(ctx, 196, 466, 0.85, '#ffffff');
  if (v.has('extra-frog')) {
    ellipse(ctx, 84, 486, 13, 9, '#57b06a');
    circle(ctx, 76, 478, 5, '#57b06a');
    circle(ctx, 92, 478, 5, '#57b06a');
    circle(ctx, 76, 477, 2, '#2b2340');
    circle(ctx, 92, 477, 2, '#2b2340');
  }
  // fountain right
  ellipse(ctx, 472, 478, 74, 22, '#b8cdd4');
  ellipse(ctx, 472, 472, 64, 17, '#8fd4e6');
  rect(ctx, 464, 420, 16, 52, '#9db8c0');
  ellipse(ctx, 472, 420, 30, 10, '#b8cdd4');
  const jetTop = v.has('fountain-jet') ? 356 : 404;
  ctx.strokeStyle = 'rgba(120,200,230,0.9)';
  ctx.lineWidth = 4;
  for (const dx of [-34, -16, 0, 16, 34]) {
    ctx.beginPath();
    ctx.moveTo(472, jetTop);
    ctx.quadraticCurveTo(472 + dx, (jetTop + 468) / 2, 472 + dx * 1.5, 468);
    ctx.stroke();
  }
  circle(ctx, 472, jetTop - 6, v.has('fountain-jet') ? 12 : 8, '#8fd4e6');
  // flower beds
  const bedColors = v.has('flower-bed') ? ['#9b5de5', '#7a4a9e', '#c39bd3'] : ['#ff6b57', '#f2b33d', '#ff8fab'];
  const rand = seededRandom(123);
  for (let i = 0; i < 22; i++) {
    flower(ctx, 24 + rand() * 210, 404 + rand() * 26, 0.75 + rand() * 0.4,
      bedColors[i % bedColors.length]);
  }
  const rand2 = seededRandom(456);
  for (let i = 0; i < 18; i++) {
    flower(ctx, 372 + rand2() * 204, 404 + rand2() * 24, 0.75 + rand2() * 0.4,
      ['#ffffff', '#f2b33d', '#ff8fab'][i % 3]);
  }
  // pots, bench, watering can, butterflies, bird
  poly(ctx, [[236, 440], [268, 440], [262, 472], [242, 472]], v.has('pot-color') ? '#1f8a8a' : '#c75146');
  circle(ctx, 252, 428, 17, '#4da65a');
  flower(ctx, 244, 420, 0.8, '#ff6b57');
  flower(ctx, 260, 424, 0.8, '#f2b33d');
  poly(ctx, [[336, 440], [368, 440], [362, 472], [342, 472]], '#c75146');
  circle(ctx, 352, 428, 17, '#357544');
  flower(ctx, 352, 418, 0.85, '#ff8fab');
  rect(ctx, 268, 496, 66, 8, '#8a5a3b');
  rect(ctx, 268, 478, 66, 7, '#a06a42');
  rect(ctx, 274, 504, 7, 16, '#5d4030');
  rect(ctx, 322, 504, 7, 16, '#5d4030');
  const canX = v.has('can-moved') ? 404 : 356;
  roundRect(ctx, canX, 492, 34, 26, 6, '#1f8a8a');
  poly(ctx, [[canX + 34, 498], [canX + 54, 486], [canX + 58, 494], [canX + 36, 508]], '#146666');
  ctx.strokeStyle = '#146666';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(canX + 14, 492, 11, Math.PI, Math.PI * 2);
  ctx.stroke();
  butterfly(ctx, 196, 250, 1.15, v.has('butterfly-color') ? '#1f8a8a' : '#f2b33d');
  butterfly(ctx, 428, 208, 0.95, '#ff8fab');
  if (v.has('extra-butterfly')) butterfly(ctx, 300, 300, 1.05, '#9b5de5');
  bird(ctx, 120, 180, 1, '#4a6b7a');
  sparkle(ctx, 520, 140, 9, '#f2b33d');
  person(ctx, 300, 452, 0.8, '#e4574c', '#5b3a6e');
}

export const WILLOW_CONSERVATORY = {
  id: 'willow-conservatory',
  name: 'Willow Conservatory',
  place: 'Postcard 5 · Glasshouse garden',
  parSeconds: 110,
  paint: paintWillowConservatory,
  differences: [
    { id: 'dome-pane', x: 462, y: 168, r: 52, kind: 'color', label: 'A dome pane turned golden' },
    { id: 'butterfly-color', x: 196, y: 250, r: 42, kind: 'color', label: 'A butterfly turned teal' },
    { id: 'extra-butterfly', x: 300, y: 300, r: 42, kind: 'extra', label: 'A violet butterfly joined in' },
    { id: 'flower-bed', x: 104, y: 414, r: 44, kind: 'color', label: 'The flower bed turned violet' },
    { id: 'missing-lotus', x: 138, y: 458, r: 40, kind: 'missing', label: 'The pink lotus is missing' },
    { id: 'extra-frog', x: 84, y: 484, r: 40, kind: 'extra', label: 'A frog hopped onto the pond' },
    { id: 'pot-color', x: 252, y: 452, r: 42, kind: 'color', label: 'A flower pot turned teal' },
    { id: 'can-moved', x: 392, y: 500, r: 54, kind: 'moved', label: 'The watering can moved' },
    { id: 'fountain-jet', x: 472, y: 404, r: 42, kind: 'size', label: 'The fountain jet grew taller' },
  ],
};

function owl(ctx, x, y, scale) {
  ellipse(ctx, x, y, 15 * scale, 19 * scale, '#8a5a3b');
  ellipse(ctx, x, y + 6 * scale, 9 * scale, 12 * scale, '#e8c99a');
  circle(ctx, x - 6 * scale, y - 9 * scale, 6 * scale, '#fff7e8');
  circle(ctx, x + 6 * scale, y - 9 * scale, 6 * scale, '#fff7e8');
  circle(ctx, x - 6 * scale, y - 9 * scale, 2.6 * scale, '#2b2340');
  circle(ctx, x + 6 * scale, y - 9 * scale, 2.6 * scale, '#2b2340');
  poly(ctx, [[x - 3 * scale, y - 3 * scale], [x + 3 * scale, y - 3 * scale], [x, y + 2 * scale]], '#f2b33d');
  poly(ctx, [[x - 14 * scale, y - 16 * scale], [x - 8 * scale, y - 26 * scale], [x - 4 * scale, y - 15 * scale]], '#8a5a3b');
  poly(ctx, [[x + 14 * scale, y - 16 * scale], [x + 8 * scale, y - 26 * scale], [x + 4 * scale, y - 15 * scale]], '#8a5a3b');
}

export function paintObservatoryHill(ctx, v) {
  skyGradient(ctx, 600, 540, [[0, '#141b3d'], [0.55, '#27356b'], [1, '#4a4a7a']]);
  starField(ctx, 600, 330, 777, 130, '#ffffff');
  // constellation
  const stars = [[96, 92], [140, 70], [184, 96], [222, 64], [258, 92]];
  ctx.strokeStyle = 'rgba(180,210,255,0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  stars.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.stroke();
  for (const [x, y] of stars) sparkle(ctx, x, y, 8, '#cfe6ff');
  if (v.has('extra-star')) sparkle(ctx, 300, 70, 11, '#ffe9a8');
  // ringed planet + moon
  circle(ctx, 486, 92, 22, v.has('planet-color') ? '#7fb069' : '#e8a2c0');
  ctx.strokeStyle = 'rgba(255,233,168,0.85)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.ellipse(486, 92, 40, 11, -0.35, 0, Math.PI * 2);
  ctx.stroke();
  if (v.has('moon-phase')) {
    circle(ctx, 84, 176, 27, '#f7ead2');
    circle(ctx, 98, 168, 23, '#232c5c');
  } else {
    circle(ctx, 84, 176, 27, '#f7ead2');
    circle(ctx, 74, 168, 6, '#e2d2ae');
    circle(ctx, 92, 186, 5, '#e2d2ae');
    circle(ctx, 84, 158, 4, '#e2d2ae');
  }
  circle(ctx, 84, 176, 40, 'rgba(247,234,210,0.14)');
  if (!v.has('missing-comet')) {
    line(ctx, 356, 150, 428, 104, 'rgba(180,225,255,0.75)', 5);
    line(ctx, 362, 160, 424, 120, 'rgba(180,225,255,0.45)', 3);
    circle(ctx, 352, 152, 8, '#eaf7ff');
    sparkle(ctx, 352, 152, 15, '#bfe9f5');
  }
  // hills
  poly(ctx, [[0, 380], [180, 316], [380, 366], [600, 322], [600, 540], [0, 540]], '#2c3a5e');
  poly(ctx, [[0, 448], [220, 396], [440, 436], [600, 408], [600, 540], [0, 540]], '#22304e');
  // observatory building
  rect(ctx, 228, 330, 150, 104, '#e8ddc8');
  for (let y = 356; y < 430; y += 26) line(ctx, 228, y, 378, y, 'rgba(160,140,110,0.4)', 2);
  ctx.fillStyle = '#8d99ae';
  ctx.beginPath();
  ctx.arc(303, 332, 82, Math.PI, Math.PI * 2);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(60,72,92,0.7)';
  ctx.lineWidth = 3;
  for (const r of [82, 58, 34]) {
    ctx.beginPath();
    ctx.arc(303, 332, r, Math.PI, Math.PI * 2);
    ctx.stroke();
  }
  rect(ctx, 292, 252, 22, 82, '#33404f');
  // telescope poking from the slit
  const tilt = v.has('telescope-angle') ? 0.55 : 0.95;
  const tx = 303 + Math.sin(tilt) * 74;
  const ty = 300 - Math.cos(tilt) * 74;
  line(ctx, 303, 306, tx, ty, '#c9a24a', 17);
  line(ctx, 303, 306, tx, ty, '#e8c97a', 9);
  circle(ctx, tx, ty, 11, '#8a6a2a');
  circle(ctx, 303, 306, 13, '#33404f');
  windowPane(ctx, 250, 368, 26, 36, true, '#5d6b7a');
  windowPane(ctx, 330, 368, 26, 36, v.has('observatory-window'), '#5d6b7a');
  rect(ctx, 290, 382, 28, 52, '#5d4030');
  circle(ctx, 312, 410, 3.5, '#f2b33d');
  // pines, owl branch, path lamps
  pineTree(ctx, 52, 452, 1.05, '#1e4a3a', '#173a2e');
  pineTree(ctx, 118, 438, 0.85, '#24543e', '#1b4230');
  pineTree(ctx, 520, 446, 1, '#1e4a3a', '#173a2e');
  pineTree(ctx, 566, 428, 0.8, '#24543e', '#1b4230');
  line(ctx, 470, 330, 548, 306, '#4a3520', 7);
  if (!v.has('missing-owl')) owl(ctx, 516, 292, 1);
  poly(ctx, [[282, 540], [330, 540], [312, 434], [298, 434]], '#4a5570');
  lampPost(ctx, 262, 492, 0.66, 'rgba(255,220,150,0.28)', true);
  lampPost(ctx, 356, 500, 0.66, 'rgba(255,220,150,0.28)', !v.has('lamp-unlit'));
  // tent + campfire
  const tent = v.has('tent-color') ? '#1f8a8a' : '#e4574c';
  poly(ctx, [[86, 512], [196, 512], [141, 440]], tent);
  poly(ctx, [[122, 512], [160, 512], [141, 468]], '#7a2f28');
  line(ctx, 141, 440, 141, 512, 'rgba(0,0,0,0.25)', 3);
  const flame = v.has('campfire-size') ? 1.55 : 1;
  line(ctx, 428, 516, 468, 506, '#5d4030', 7);
  line(ctx, 468, 516, 428, 506, '#6b4a2e', 7);
  poly(ctx, [[448, 512 - 38 * flame], [430, 512], [466, 512]], '#ff8c42');
  poly(ctx, [[448, 512 - 26 * flame], [438, 512], [458, 512]], '#f2b33d');
  circle(ctx, 448, 500, 30 * flame, 'rgba(255,180,90,0.18)');
  person(ctx, 404, 518, 0.78, '#5b3a6e', '#f2b33d');
  cat(ctx, 240, 512, 0.85, '#e8ddc8');
}

export const OBSERVATORY_HILL = {
  id: 'observatory-hill',
  name: 'Observatory Hill',
  place: 'Postcard 6 · Star party',
  parSeconds: 120,
  paint: paintObservatoryHill,
  differences: [
    { id: 'extra-star', x: 300, y: 70, r: 40, kind: 'extra', label: 'A new star joined the constellation' },
    { id: 'planet-color', x: 486, y: 92, r: 48, kind: 'color', label: 'The ringed planet turned green' },
    { id: 'moon-phase', x: 84, y: 176, r: 48, kind: 'pattern', label: 'The moon became a crescent' },
    { id: 'missing-comet', x: 388, y: 128, r: 50, kind: 'missing', label: 'The comet streaked away' },
    { id: 'telescope-angle', x: 344, y: 258, r: 52, kind: 'moved', label: 'The telescope swung round' },
    { id: 'observatory-window', x: 343, y: 386, r: 40, kind: 'detail', label: 'An observatory window lit up' },
    { id: 'missing-owl', x: 516, y: 292, r: 42, kind: 'missing', label: 'The owl flew off' },
    { id: 'tent-color', x: 141, y: 482, r: 50, kind: 'color', label: 'The tent turned teal' },
    { id: 'lamp-unlit', x: 356, y: 438, r: 42, kind: 'detail', label: 'A path lamp went out' },
    { id: 'campfire-size', x: 448, y: 492, r: 46, kind: 'size', label: 'The campfire flared up' },
  ],
};
