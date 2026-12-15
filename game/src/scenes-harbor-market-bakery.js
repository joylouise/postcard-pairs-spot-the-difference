// Postcard Pairs — scene painters, part one: harbor, market, bakery.
// Each painter draws the same postcard twice; the variant set names the
// differences switched on for the right-hand copy.
import {
  skyGradient, circle, ring, ellipse, rect, roundRect, poly, line, cloud,
  bird, sunDisc, sparkle, tree, lampPost, bunting, windowPane, house, boat,
  flower, cat, person, awning, crate, waveLines,
} from './paint-kit.js';
import { seededRandom } from './config.js';

function lanternString(ctx, y, missingIndex) {
  ctx.strokeStyle = 'rgba(43,35,64,0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(16, y - 26);
  ctx.quadraticCurveTo(300, y + 26, 584, y - 26);
  ctx.stroke();
  const colors = ['#ff6b57', '#f2b33d', '#1f8a8a', '#ff8fab', '#7fb069'];
  for (let i = 0; i < 9; i++) {
    if (i === missingIndex) continue;
    const t = (i + 0.5) / 9;
    const x = 16 + t * 568;
    const sagY = y - 26 + Math.sin(t * Math.PI) * 34;
    line(ctx, x, sagY, x, sagY + 10, 'rgba(43,35,64,0.6)', 2);
    circle(ctx, x, sagY + 22, 15, 'rgba(255,214,120,0.35)');
    ellipse(ctx, x, sagY + 22, 10, 13, colors[i % colors.length]);
    line(ctx, x - 10, sagY + 22, x + 10, sagY + 22, 'rgba(255,255,255,0.5)', 2);
  }
}

export function paintLanternHarbor(ctx, v) {
  skyGradient(ctx, 600, 540, [[0, '#7e5aa7'], [0.45, '#e87a8a'], [0.72, '#ffb26b'], [1, '#ffd98a']]);
  sunDisc(ctx, 428, 168, v.has('sun-size') ? 30 : 46, '#fff3c4', 'rgba(255,220,150,0.35)');
  cloud(ctx, 130, 84, 1, 'rgba(255,205,190,0.85)');
  cloud(ctx, 500, 66, 0.8, 'rgba(255,190,180,0.8)');
  cloud(ctx, 300, 120, 0.65, 'rgba(255,215,195,0.7)');
  bird(ctx, 196, 128, 1, '#4a3560');
  bird(ctx, 248, 104, 0.8, '#4a3560');
  bird(ctx, 520, 132, 0.9, '#4a3560');
  if (v.has('extra-bird')) bird(ctx, 150, 176, 1.15, '#4a3560');
  // distant headland
  poly(ctx, [[0, 330], [150, 268], [320, 322], [470, 282], [600, 330], [600, 380], [0, 380]], '#8a5f8f');
  // harbour houses
  house(ctx, 196, 372, 74, 84, '#f7ead2', '#c75146');
  house(ctx, 282, 378, 64, 70, '#f3d9b8', '#1f8a8a');
  house(ctx, 356, 374, 70, 80, '#fbe3c5', '#5b3a6e');
  house(ctx, 470, 380, 78, 92, '#f7ead2', '#d94f3d');
  windowPane(ctx, 216, 318, 18, 22, true);
  windowPane(ctx, 240, 318, 18, 22, false);
  windowPane(ctx, 300, 330, 16, 20, true);
  windowPane(ctx, 378, 322, 17, 21, true);
  windowPane(ctx, 492, 316, 18, 22, v.has('lit-window'));
  windowPane(ctx, 520, 316, 18, 22, true);
  windowPane(ctx, 506, 348, 18, 20, true);
  // lighthouse on rocks
  poly(ctx, [[18, 392], [70, 352], [132, 360], [168, 392], [168, 420], [18, 420]], '#5d4a6b');
  poly(ctx, [[66, 356], [118, 356], [110, 190], [74, 190]], '#fff7e8');
  const stripe = v.has('lighthouse-stripe') ? '#1f8a8a' : '#e4574c';
  poly(ctx, [[70, 316], [114, 316], [112, 282], [72, 282]], stripe);
  poly(ctx, [[73, 248], [111, 248], [110, 218], [74, 218]], stripe);
  rect(ctx, 68, 178, 48, 14, '#33404f');
  rect(ctx, 78, 148, 28, 32, '#ffd97a');
  line(ctx, 92, 148, 92, 180, '#33404f', 4);
  poly(ctx, [[70, 148], [114, 148], [92, 122]], '#c75146');
  circle(ctx, 92, 118, 5, '#f2b33d');
  poly(ctx, [[106, 156], [300, 118], [300, 196]], 'rgba(255,233,168,0.20)');
  rect(ctx, 84, 326, 16, 30, '#5d4030');
  // water
  rect(ctx, 0, 392, 600, 148, '#2e7f9e');
  rect(ctx, 0, 392, 600, 10, '#57a8bf');
  ellipse(ctx, 428, 430, 66, 9, 'rgba(255,220,150,0.55)');
  ellipse(ctx, 428, 462, 44, 7, 'rgba(255,220,150,0.4)');
  ellipse(ctx, 92, 432, 40, 7, 'rgba(255,233,168,0.4)');
  waveLines(ctx, 600, 418, 4, '#bfe9f5', 41);
  boat(ctx, 252, 440, 0.95, '#c75146', '#fff7e8');
  boat(ctx, 402, 472, 1.15, '#1f6f8b', v.has('sail-color') ? '#ff6b57' : '#fff7e8');
  boat(ctx, 540, 438, 0.7, '#5b3a6e', '#f7ead2');
  // dock
  rect(ctx, 0, 498, 600, 42, '#8a5a3b');
  for (let x = 8; x < 600; x += 46) line(ctx, x, 498, x, 540, 'rgba(0,0,0,0.22)', 3);
  rect(ctx, 0, 494, 600, 8, '#a06a42');
  const barrelX = v.has('barrel-moved') ? 516 : 452;
  roundRect(ctx, barrelX, 456, 34, 42, 8, '#7a4a2b');
  line(ctx, barrelX, 468, barrelX + 34, 468, '#5d3820', 4);
  line(ctx, barrelX, 486, barrelX + 34, 486, '#5d3820', 4);
  roundRect(ctx, 36, 464, 44, 34, 4, '#a06a42');
  line(ctx, 36, 464, 80, 498, 'rgba(0,0,0,0.25)', 3);
  line(ctx, 80, 464, 36, 498, 'rgba(0,0,0,0.25)', 3);
  person(ctx, 150, 500, 0.82, '#1f8a8a', '#f2b33d');
  line(ctx, 158, 452, 196, 428, '#5d4030', 3);
  line(ctx, 196, 428, 196, 462, 'rgba(255,255,255,0.7)', 1.6);
  cat(ctx, 330, 492, 0.9, '#3c3550');
  lanternString(ctx, 36, v.has('missing-lantern') ? 2 : -1);
}

export const LANTERN_HARBOR = {
  id: 'lantern-harbor',
  name: 'Lantern Harbor',
  place: 'Postcard 1 · Sunset quay',
  parSeconds: 75,
  paint: paintLanternHarbor,
  differences: [
    { id: 'sun-size', x: 428, y: 168, r: 52, kind: 'size', label: 'The sun shrank' },
    { id: 'lighthouse-stripe', x: 92, y: 282, r: 46, kind: 'color', label: 'Lighthouse stripes turned teal' },
    { id: 'extra-bird', x: 150, y: 176, r: 40, kind: 'extra', label: 'An extra gull appeared' },
    { id: 'missing-lantern', x: 174, y: 44, r: 42, kind: 'missing', label: 'A festival lantern is missing' },
    { id: 'lit-window', x: 501, y: 327, r: 40, kind: 'detail', label: 'A harbour window lit up' },
    { id: 'sail-color', x: 418, y: 432, r: 48, kind: 'color', label: 'The big sail turned coral' },
    { id: 'barrel-moved', x: 484, y: 477, r: 52, kind: 'moved', label: 'The barrel rolled along the dock' },
  ],
};

function marketStall(ctx, x, awningA, awningB, seed, fruit) {
  rect(ctx, x + 8, 300, 10, 150, '#7a4a2b');
  rect(ctx, x + 142, 300, 10, 150, '#7a4a2b');
  rect(ctx, x, 356, 160, 16, '#a06a42');
  rect(ctx, x + 6, 372, 148, 58, '#8a5a3b');
  awning(ctx, x - 8, 262, 176, awningA, awningB);
  crate(ctx, x + 14, 322, 58, 34, '#b07a45', fruit, seed);
  crate(ctx, x + 86, 322, 58, 34, '#9c6a3a', fruit, seed + 7);
  crate(ctx, x + 22, 392, 52, 32, '#9c6a3a', fruit, seed + 13);
  crate(ctx, x + 88, 392, 52, 32, '#b07a45', fruit, seed + 21);
}

export function paintMarigoldMarket(ctx, v) {
  skyGradient(ctx, 600, 540, [[0, '#8fd8f2'], [0.55, '#cdeffd'], [1, '#fff3d6']]);
  sunDisc(ctx, 66, 70, 34, '#fff3c4', 'rgba(255,230,160,0.5)');
  cloud(ctx, 250, 64, 0.9, 'rgba(255,255,255,0.92)');
  cloud(ctx, 480, 92, 0.75, 'rgba(255,255,255,0.9)');
  bird(ctx, 380, 66, 0.9, '#4a6b7a');
  bird(ctx, 424, 88, 0.7, '#4a6b7a');
  // back buildings
  rect(ctx, 0, 150, 150, 220, '#f6c177');
  rect(ctx, 150, 128, 170, 242, '#f2a65a');
  rect(ctx, 320, 158, 150, 212, '#e88ca0');
  rect(ctx, 470, 138, 130, 232, '#f6d8a8');
  poly(ctx, [[-8, 150], [158, 150], [75, 104]], '#c75146');
  poly(ctx, [[142, 128], [328, 128], [235, 82]], '#a84a5e');
  poly(ctx, [[312, 158], [478, 158], [395, 114]], '#7a4a6e');
  poly(ctx, [[462, 138], [608, 138], [535, 96]], '#c75146');
  windowPane(ctx, 34, 190, 30, 40, false);
  windowPane(ctx, 92, 190, 30, 40, true);
  windowPane(ctx, 188, 172, 30, 40, false);
  windowPane(ctx, 256, 172, 30, 40, false);
  windowPane(ctx, 356, 196, 28, 38, true);
  windowPane(ctx, 414, 196, 28, 38, false);
  windowPane(ctx, 506, 182, 28, 38, false);
  if (!v.has('flower-box')) {
    rect(ctx, 88, 234, 42, 12, '#7a4a2b');
    flower(ctx, 98, 230, 0.8, '#ff6b57');
    flower(ctx, 110, 226, 0.9, '#ff8fab');
    flower(ctx, 122, 230, 0.8, '#f2b33d');
  }
  // ground
  rect(ctx, 0, 430, 600, 110, '#e8c99a');
  for (let i = 0; i < 26; i++) {
    const rand = seededRandom(90 + i);
    ellipse(ctx, rand() * 600, 446 + rand() * 84, 26, 6, 'rgba(190,150,100,0.35)');
  }
  bunting(ctx, 6, 206, 300, 186, 42, ['#ff6b57', '#f2b33d', '#1f8a8a', '#ff8fab']);
  bunting(ctx, 300, 186, 594, 210, 42, ['#1f8a8a', '#ff8fab', '#f2b33d', '#7fb069']);
  // three stalls
  marketStall(ctx, 18, '#e4574c', '#fff7e8', 11, ['#ff8c42', '#f2b33d', '#e4574c']);
  marketStall(ctx, 220, v.has('awning-color') ? '#1f8a8a' : '#f2b33d', '#fff7e8', 31,
    ['#7fb069', '#a7c957', '#386641']);
  marketStall(ctx, 422, '#5b3a6e', '#f7ead2', 51,
    v.has('melon-color') ? ['#9b5de5', '#b07fe8', '#7a4a9e'] : ['#57b06a', '#7fb069', '#386641']);
  // hanging sign over the middle stall
  line(ctx, 300, 206, 300, 228, '#5d4030', 3);
  roundRect(ctx, 252, 228, 96, 34, 8, '#7a4a2b');
  flower(ctx, 272, 245, 1, v.has('sign-flower') ? '#1f8a8a' : '#ff8fab');
  ctx.fillStyle = '#fff7e8';
  ctx.font = 'bold 17px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('MARKET', 316, 251);
  // people, cat, baskets, balloon
  person(ctx, 196, 492, 0.95, '#e4574c', v.has('hat-color') ? '#5b3a6e' : '#f2b33d');
  person(ctx, 404, 496, 0.9, '#1f8a8a', '#fff7e8');
  if (!v.has('missing-cat')) cat(ctx, 548, 486, 1, '#e88c4a');
  const basketX = v.has('basket-moved') ? 96 : 140;
  poly(ctx, [[basketX, 478], [basketX + 46, 478], [basketX + 38, 508], [basketX + 8, 508]], '#b07a45');
  circle(ctx, basketX + 14, 474, 10, '#e4574c');
  circle(ctx, basketX + 30, 470, 10, '#f2b33d');
  circle(ctx, basketX + 40, 476, 9, '#7fb069');
  if (v.has('extra-balloon')) {
    line(ctx, 412, 430, 420, 352, 'rgba(43,35,64,0.6)', 2);
    ellipse(ctx, 422, 322, 24, 30, '#ff6b57');
    poly(ctx, [[416, 350], [428, 350], [422, 362]], '#d94f3d');
    ellipse(ctx, 413, 310, 7, 12, 'rgba(255,255,255,0.55)');
  }
  tree(ctx, 588, 452, 0.85, '#4da65a', '#357544');
}

export const MARIGOLD_MARKET = {
  id: 'marigold-market',
  name: 'Marigold Market',
  place: 'Postcard 2 · Morning stalls',
  parSeconds: 90,
  paint: paintMarigoldMarket,
  differences: [
    { id: 'flower-box', x: 109, y: 230, r: 42, kind: 'missing', label: 'The window flower box vanished' },
    { id: 'awning-color', x: 342, y: 284, r: 46, kind: 'color', label: 'The middle awning turned teal' },
    { id: 'sign-flower', x: 272, y: 245, r: 36, kind: 'color', label: 'The sign flower changed colour' },
    { id: 'extra-balloon', x: 422, y: 324, r: 42, kind: 'extra', label: 'A balloon floated in' },
    { id: 'hat-color', x: 196, y: 400, r: 42, kind: 'color', label: 'A shopper swapped hats' },
    { id: 'missing-cat', x: 552, y: 478, r: 44, kind: 'missing', label: 'The market cat wandered off' },
    { id: 'basket-moved', x: 141, y: 488, r: 52, kind: 'moved', label: 'The shopping basket moved' },
    { id: 'melon-color', x: 500, y: 338, r: 44, kind: 'color', label: 'The melons ripened purple' },
  ],
};

export function paintCopperKettleBakery(ctx, v) {
  skyGradient(ctx, 600, 540, [[0, '#a8dcf0'], [0.6, '#dff4fb'], [1, '#fff3d6']]);
  cloud(ctx, 96, 66, 0.85, 'rgba(255,255,255,0.92)');
  cloud(ctx, 512, 54, 0.7, 'rgba(255,255,255,0.9)');
  bird(ctx, 300, 58, 0.85, '#4a6b7a');
  // neighbouring rooftops
  poly(ctx, [[0, 210], [96, 150], [190, 210], [190, 540], [0, 540]], '#e8a2a2');
  poly(ctx, [[600, 196], [508, 140], [420, 196], [420, 540], [600, 540]], '#a8c3a0');
  windowPane(ctx, 48, 260, 30, 42, false);
  windowPane(ctx, 112, 260, 30, 42, true);
  windowPane(ctx, 470, 250, 30, 42, false);
  windowPane(ctx, 532, 250, 30, 42, false);
  // bakery facade
  rect(ctx, 150, 170, 300, 300, '#fdf0d5');
  for (let y = 196; y < 460; y += 34) line(ctx, 150, y, 450, y, 'rgba(210,170,120,0.35)', 2);
  poly(ctx, [[132, 172], [468, 172], [300, 84]], '#b5533c');
  for (let i = 0; i < 9; i++) line(ctx, 168 + i * 34, 160, 300, 92, 'rgba(0,0,0,0.14)', 3);
  rect(ctx, 386, 92, 34, 58, '#c97b63');
  rect(ctx, 380, 84, 46, 12, '#a85f4c');
  circle(ctx, 404, 66, 13, 'rgba(255,255,255,0.85)');
  circle(ctx, 420, 48, 17, 'rgba(255,255,255,0.75)');
  circle(ctx, v.has('smoke-puff') ? 446 : 440, 30, v.has('smoke-puff') ? 10 : 21, 'rgba(255,255,255,0.6)');
  // sign board with kettle
  roundRect(ctx, 176, 182, 248, 52, 10, '#5d4030');
  const kettle = v.has('kettle-color') ? '#1f8a8a' : '#d98e4a';
  ellipse(ctx, 212, 214, 17, 14, kettle);
  poly(ctx, [[226, 208], [242, 198], [244, 206], [228, 216]], kettle);
  ctx.strokeStyle = kettle;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(212, 202, 11, Math.PI, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'bold 21px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('COPPER KETTLE', 326, 216);
  // big display window with cake shelves
  rect(ctx, 172, 252, 170, 168, '#7a4a2b');
  rect(ctx, 182, 262, 150, 148, '#cfeef7');
  poly(ctx, [[182, 262], [250, 262], [206, 410], [182, 410]], 'rgba(255,255,255,0.35)');
  rect(ctx, 182, 262, 150, 16, '#e4574c');
  for (let i = 0; i < 6; i++) circle(ctx, 196 + i * 26, 278, 12, '#e4574c');
  if (v.has('curtain-pattern')) {
    for (let i = 0; i < 5; i++) flower(ctx, 198 + i * 30, 288, 0.9, '#ff8fab');
  }
  rect(ctx, 188, 330, 138, 7, '#a06a42');
  rect(ctx, 188, 384, 138, 7, '#a06a42');
  // cakes on the top shelf
  const cakeA = v.has('cake-color') ? '#7fb069' : '#ff8fab';
  roundRect(ctx, 198, 302, 44, 28, 5, cakeA);
  rect(ctx, 198, 302, 44, 9, '#fff7e8');
  circle(ctx, 210, 298, 6, '#e4574c');
  circle(ctx, 224, 296, 6, '#e4574c');
  circle(ctx, 236, 298, 6, '#e4574c');
  roundRect(ctx, 256, 306, 38, 24, 5, '#8a5a3b');
  rect(ctx, 256, 306, 38, 8, '#f2b33d');
  if (!v.has('missing-cupcake')) {
    poly(ctx, [[304, 330], [328, 330], [322, 308], [310, 308]], '#e4574c');
    circle(ctx, 316, 304, 12, '#fff7e8');
    circle(ctx, 316, 292, 5, '#e4574c');
  }
  // croissants + loaf on the lower shelf
  for (let i = 0; i < 3; i++) {
    ellipse(ctx, 212 + i * 34, 372, 15, 10, '#d98e4a');
    line(ctx, 204 + i * 34, 364, 220 + i * 34, 380, '#b5533c', 3);
  }
  ellipse(ctx, 306, 370, 20, 13, '#b07a45');
  line(ctx, 294, 362, 306, 372, '#8a5a3b', 3);
  line(ctx, 306, 360, 316, 370, '#8a5a3b', 3);
  // door with wreath
  rect(ctx, 366, 262, 64, 158, '#1f6f8b');
  windowPane(ctx, 382, 280, 32, 44, true, '#14505f');
  circle(ctx, 420, 356, 5, '#f2b33d');
  if (!v.has('missing-wreath')) {
    ring(ctx, 398, 348, 17, '#357544', 8);
    flower(ctx, 384, 336, 0.7, '#ff6b57');
    flower(ctx, 412, 336, 0.7, '#f2b33d');
    flower(ctx, 398, 364, 0.7, '#ff8fab');
  }
  awning(ctx, 164, 240, 282, '#e4574c', '#fff7e8', 9);
  // pavement, cafe tables, cat, pigeons
  rect(ctx, 0, 470, 600, 70, '#d9c8ae');
  for (let x = 0; x < 600; x += 75) line(ctx, x, 470, x - 20, 540, 'rgba(160,130,95,0.5)', 3);
  const umbrella = v.has('umbrella-color') ? '#5b3a6e' : '#1f8a8a';
  line(ctx, 96, 452, 96, 512, '#5d4030', 4);
  poly(ctx, [[34, 452], [158, 452], [96, 404]], umbrella);
  ellipse(ctx, 96, 452, 62, 8, umbrella);
  ellipse(ctx, 96, 486, 34, 8, '#fff7e8');
  rect(ctx, 92, 486, 8, 26, '#7a4a2b');
  circle(ctx, 84, 480, 6, '#e4574c');
  circle(ctx, 108, 480, 6, '#f2b33d');
  line(ctx, 512, 458, 512, 514, '#5d4030', 4);
  poly(ctx, [[456, 458], [568, 458], [512, 414]], '#f2b33d');
  ellipse(ctx, 512, 458, 56, 8, '#f2b33d');
  ellipse(ctx, 512, 490, 32, 8, '#fff7e8');
  rect(ctx, 508, 490, 8, 24, '#7a4a2b');
  cat(ctx, 238, 452, 1, '#e88c4a');
  ellipse(ctx, 452, 508, 13, 9, '#8d99ae');
  circle(ctx, 464, 500, 7, '#8d99ae');
  poly(ctx, [[470, 500], [480, 503], [470, 506]], '#f2b33d');
  if (v.has('extra-pigeon')) {
    ellipse(ctx, 150, 516, 13, 9, '#6c7a89');
    circle(ctx, 162, 508, 7, '#6c7a89');
    poly(ctx, [[168, 508], [178, 511], [168, 514]], '#f2b33d');
  }
  sparkle(ctx, 548, 120, 10, '#f2b33d');
}

export const COPPER_KETTLE_BAKERY = {
  id: 'copper-kettle-bakery',
  name: 'Copper Kettle Bakery',
  place: 'Postcard 3 · Cake window',
  parSeconds: 95,
  paint: paintCopperKettleBakery,
  differences: [
    { id: 'smoke-puff', x: 443, y: 30, r: 38, kind: 'size', label: 'The chimney smoke thinned' },
    { id: 'kettle-color', x: 218, y: 208, r: 40, kind: 'color', label: 'The kettle on the sign turned teal' },
    { id: 'cake-color', x: 220, y: 314, r: 40, kind: 'color', label: 'The pink cake turned green' },
    { id: 'missing-cupcake', x: 316, y: 312, r: 38, kind: 'missing', label: 'A cupcake left the shelf' },
    { id: 'curtain-pattern', x: 257, y: 276, r: 42, kind: 'pattern', label: 'Flowers bloomed on the curtain' },
    { id: 'missing-wreath', x: 398, y: 348, r: 40, kind: 'missing', label: 'The door wreath is gone' },
    { id: 'umbrella-color', x: 96, y: 432, r: 48, kind: 'color', label: 'The cafe umbrella turned plum' },
    { id: 'extra-pigeon', x: 158, y: 510, r: 40, kind: 'extra', label: 'An extra pigeon arrived' },
  ],
};
