// Plate I — Venetian Canal Belltower at dusk.
import { W, H, TAU, INK, rng, rect, ell, circ, poly, path, arch, shape, fill, ink, wash, paint, linear, glow, hatch, shade, sparkle,
  washGrad, stippleShadow, waterShimmer, windowGlow } from './brush.js';

export const caption = ['Pl. I — The Campanile at Dusk, Cannaregio', 'Archive Nº 1771-V'];
export const diffs = [
  { id: 'clock', x: 455, y: 128, r: 18, note: 'Clock hands shifted 35 min ahead', forger: 'clockwright' },
  { id: 'reflection', x: 60, y: 322, r: 22, note: "Lantern's reflection missing from the canal", forger: 'reflectionist', uv: true },
  { id: 'chimney', x: 240, y: 90, r: 21, note: 'Extra funnel chimney on the palazzo roof', forger: 'calligrapher' },
  { id: 'pennant', x: 412, y: 318, r: 16, note: 'Gondola pennant dyed green, not red', forger: 'calligrapher' },
  { id: 'mullion', x: 120, y: 172, r: 20, note: 'Arched window lost its stone mullion', forger: 'calligrapher' },
  { id: 'pigeon', x: 446, y: 183, r: 15, note: 'A pigeon perches on the belltower ledge', forger: 'botanist' },
  { id: 'keystone', x: 548, y: 245, r: 15, note: 'Bridge keystone recut with a diamond boss', forger: 'calligrapher' },
  { id: 'oar', x: 336, y: 345, r: 42, note: "The gondolier's oar is missing", forger: 'clockwright' },
  { id: 'moon', x: 99, y: 55, r: 20, note: 'Moon waxes to a crescent — wrong night', forger: 'reflectionist', uv: true },
  { id: 'window', x: 39, y: 169, r: 18, note: 'A dark window now glows with candlelight', forger: 'reflectionist', uv: true },
  { id: 'bell', x: 455, y: 74, r: 13, note: 'The great bell is gone from the belfry', forger: 'clockwright' },
  { id: 'geranium', x: 170, y: 189, r: 15, note: 'Geranium box blooms under a bare sill', forger: 'botanist' },
  { id: 'crest', x: 268, y: 170, r: 14, note: 'Palazzo crest recut: cross becomes three bezants', forger: 'calligrapher', uv: true },
];

const OCHRE = '#d9a24a', BRICK = '#b4553d', STONE = '#d4c4a2', WATER = 268;

export function draw(c, on) {
  sky(c, on);
  farShore(c);
  palazzo(c, on);
  tower(c, on);
  bridge(c, on);
  canal(c, on);
  gondola(c, on);
}

function sky(c, on) {
  fill(c, rect(0, 0, W, WATER), linear(c, 0, 0, 0, WATER, ['#17337e', '#2f53a0', '#6d86bb', '#d9bf8f']));
  twilightMist(c);
  for (const [x, y, w] of [[70, 118, 150], [300, 84, 190], [500, 140, 130], [210, 176, 170], [420, 200, 120]]) {
    wash(c, ell(x, y, w / 2, 5), '#f6e3bd', 0.2);
    ink(c, path(x - w * 0.4, y + 3, x + w * 0.35, y + 3), 0.5, '#f6e3bd', 0.35);
  }
  const r = rng(31);
  for (let i = 0; i < 16; i++) sparkle(c, 150 + r() * 430, 16 + r() * 80, 1.2 + r() * 1.6, '#f7ecc8', 0.85);
  // golden dusk rays and two distant gulls
  c.globalCompositeOperation = 'screen';
  for (const [x0, x1, a] of [[150, 230, 0.18], [270, 330, 0.13], [390, 440, 0.1]]) {
    fill(c, poly(600, -20, 640, 10, x1, WATER, x0, WATER), linear(c, 600, 0, x0, WATER, ['#ffd99a', '#ffd99a00']), a);
  }
  c.globalCompositeOperation = 'source-over';
  for (const [x, y, s] of [[214, 38, 1], [237, 28, 0.8]]) {
    ink(c, shape((k) => { k.moveTo(x - 6 * s, y); k.quadraticCurveTo(x - 3 * s, y - 4 * s, x, y); k.quadraticCurveTo(x + 3 * s, y - 4 * s, x + 6 * s, y); }), 1.2, '#2a2440', 0.75);
  }
  glow(c, 96, 58, 48, '#fff2cc', 0.35);
  c.save();
  if (on('moon')) { c.beginPath(); c.rect(0, 0, W, H); c.arc(105, 52, 15, 0, TAU); c.clip('evenodd'); }
  fill(c, circ(96, 58, 17), '#f7edd3');
  for (const [x, y, s] of [[91, 53, 4], [101, 63, 3], [94, 66, 2]]) fill(c, circ(x, y, s), '#d8c9a2', 0.7);
  ink(c, circ(96, 58, 17), 0.7, INK, 0.6);
  c.restore();
}

/** Peach-gold twilight mist over the lagoon, warmest behind the domes. */
function twilightMist(c) {
  fill(c, rect(0, 168, W, WATER - 168), linear(c, 0, 168, 0, WATER, ['#ffc89000', '#ffc79566', '#ffd9a8aa', '#ffe6bf99']));
  glow(c, 345, 236, 150, '#ffd3a0', 0.45);
  glow(c, 345, 248, 70, '#fff0d0', 0.35);
}

function farShore(c) {
  const far = '#7e8db6';
  wash(c, poly(0, 270, 0, 252, 60, 246, 140, 248, 230, 240, 300, 246, 420, 244, 600, 250, 600, 270), far, 0.6);
  paint(c, arch(302, 196, 56, 52), '#8a99bf', 0.9, 0.6);
  hatch(c, arch(302, 196, 56, 52), 0.3, 3, 0.25);
  paint(c, rect(326, 184, 8, 14), '#8a99bf', 0.9, 0.6);
  ink(c, path(330, 176, 330, 184, 327, 179, 333, 179), 0.6);
  paint(c, rect(378, 210, 9, 38), '#8a99bf', 0.9, 0.6);
  paint(c, poly(376, 210, 382.5, 196, 389, 210), '#8a99bf', 0.9, 0.6);
  for (let x = 240; x < 420; x += 22) paint(c, rect(x, 236 + (x % 3) * 3, 18, 14), '#97a3c2', 0.8, 0.4);
}

function chimney(c, x) {
  paint(c, rect(x - 4, 86, 8, 20), '#a8493a', 0.9, 0.9);
  paint(c, poly(x - 10, 74, x + 10, 74, x + 5, 87, x - 5, 87), '#c66d4e', 0.9, 0.9);
  hatch(c, poly(x - 10, 74, x + 10, 74, x + 5, 87, x - 5, 87), 1.2, 2.5, 0.35);
  ink(c, path(x - 11, 74, x + 11, 74), 1.6);
}

function palazzo(c, on) {
  const body = rect(14, 128, 272, 142);
  paint(c, body, OCHRE, 0.85, 1.1);
  hatch(c, body, 0.9, 5, 0.12);
  hatch(c, rect(14, 238, 272, 32), 0, 3, 0.22);
  washGrad(c, body, linear(c, 0, 128, 0, 270, ['#f6d08a', '#c98a3a', '#8a5a2a']), 0.35);
  wash(c, rect(250, 128, 36, 142), '#8a5a2a', 0.25);
  stippleShadow(c, rect(252, 134, 34, 136), 101, 200, '#4a2a12', 0.25);
  // rusticated ashlar on the water storey
  ink(c, shape((k) => { for (let y = 208, row = 0; y < 268; y += 10, row++) { k.moveTo(14, y); k.lineTo(286, y); for (let x = 14 + (row % 2) * 13; x < 286; x += 26) { k.moveTo(x, y); k.lineTo(x, y + 10); } } }), 0.6, '#6a4520', 0.25);
  const roof = poly(8, 122, 34, 104, 266, 104, 292, 122);
  paint(c, roof, '#b4553b', 0.85, 1);
  c.save(); c.beginPath(); roof(c); c.clip();
  ink(c, shape((k) => { for (let y = 107, row = 0; y < 124; y += 4.5, row++) for (let x = (row % 2) * 3; x < 300; x += 6) { k.moveTo(x, y); k.arc(x + 3, y, 3, Math.PI, 0, true); } }), 0.6, '#5a2418', 0.55);
  c.restore();
  hatch(c, roof, -0.15, 3, 0.22);
  chimney(c, 70); chimney(c, 176);
  if (on('chimney')) chimney(c, 240);
  paint(c, rect(10, 122, 280, 8), '#e9c98e', 0.95, 1);
  for (let x = 14; x < 288; x += 6) ink(c, path(x, 130, x, 133), 0.7);
  // piano nobile: arched windows, two lit from within
  for (const x of [30, 66, 160, 196, 232]) {
    paint(c, arch(x, 148, 18, 38), '#3a2a26', 0.9, 1);
    if (x === 66 || x === 196 || (x === 30 && on('window'))) wash(c, arch(x + 3, 154, 12, 30), '#f2b85c', 0.55);
    paint(c, rect(x - 3, 186, 24, 3), '#efd7a8', 1, 0.7);
  }
  windowGlow(c, 75, 169, 20); windowGlow(c, 205, 169, 20);
  if (on('window')) windowGlow(c, 39, 170, 12);
  if (on('geranium')) {
    paint(c, rect(158, 189, 24, 6), '#a8493a', 1, 0.8);
    for (let i = 0; i < 6; i++) fill(c, ell(161 + i * 3.6, 187, 2.6, 1.6, i), '#4f7a3a');
    for (const x of [162, 168, 174, 179]) { fill(c, circ(x, 184.5, 2.4), '#d8322a'); fill(c, circ(x - 0.6, 184, 0.8), '#ff9a7a'); }
  }
  paint(c, arch(102, 144, 36, 46), '#3a2a26', 0.9, 1.1);
  wash(c, arch(105, 150, 30, 38), '#f2b85c', 0.3);
  if (!on('mullion')) {
    paint(c, rect(118.5, 158, 3, 32), '#efd7a8', 1, 0.7);
    ink(c, shape((k) => { k.moveTo(104, 164); k.arc(111, 164, 7, Math.PI, 0); k.moveTo(122, 164); k.arc(129, 164, 7, Math.PI, 0); }), 1.1, '#efd7a8');
    ink(c, path(118.5, 158, 121.5, 158), 0.8);
  }
  // the family crest
  const shield = shape((k) => { k.moveTo(259, 160); k.lineTo(277, 160); k.lineTo(277, 170); k.quadraticCurveTo(277, 178, 268, 182); k.quadraticCurveTo(259, 178, 259, 170); k.closePath(); });
  paint(c, shield, '#a8322a', 1, 0.9);
  if (on('crest')) for (const [x, y] of [[264, 166], [272, 166], [268, 174]]) paint(c, circ(x, y, 2.6), '#e8c35a', 1, 0.5);
  else paint(c, shape((k) => { k.rect(266.5, 162, 3, 17); k.rect(261, 167.5, 14, 3); }), '#e8c35a', 1, 0.5);
  ink(c, path(257, 157.5, 279, 157.5), 1.4);
  paint(c, rect(96, 190, 48, 5), '#efd7a8', 1, 0.8);
  for (let x = 99; x < 143; x += 4) ink(c, path(x, 195, x, 203), 0.8);
  ink(c, path(96, 203, 144, 203), 1);
  // water storey: grilled windows and the water gate
  for (const x of [34, 74, 170, 208, 246]) {
    paint(c, rect(x, 210, 14, 22), '#3a2a26', 0.9, 0.9);
    ink(c, path(x + 4.7, 210, x + 4.7, 232, x + 9.3, 232, x + 9.3, 210), 0.5, '#c9b38a');
    if (x !== 170) flowerBox(c, x + 7, 233);
  }
  sleepingCat(c);
  paint(c, arch(102, 220, 36, 50), '#22252c', 0.95, 1.2);
  for (let a = 0; a <= 8; a++) {
    const t = Math.PI + (a / 8) * Math.PI;
    ink(c, path(120 + Math.cos(t) * 18, 238 + Math.sin(t) * 18, 120 + Math.cos(t) * 24, 238 + Math.sin(t) * 24), 0.8);
  }
  ink(c, shape((k) => { k.moveTo(52, 200); k.quadraticCurveTo(60, 196, 60, 206); }), 1.2);
  glow(c, 60, 214, 26, '#ffd27a', 0.55);
  windowGlow(c, 60, 214, 16);
  paint(c, poly(56, 207, 64, 207, 66, 214, 63, 222, 57, 222, 54, 214), '#f7cd6c', 1, 0.9);
  for (const x of [168, 186]) {
    paint(c, rect(x, 232, 6, 88), '#efe8d8', 1, 0.8);
    c.save(); c.beginPath(); c.rect(x, 232, 6, 88); c.clip();
    for (let y = 232; y < 330; y += 9) fill(c, poly(x, y, x + 6, y - 4, x + 6, y + 0, x, y + 4), '#2d4c98', 0.9);
    c.restore();
    paint(c, ell(x + 3, 231, 4, 3), '#2d4c98', 1, 0.7);
  }
}

/** A terracotta box of ivy and cream blossoms. */
function flowerBox(c, x, y) {
  for (let i = 0; i < 5; i++) fill(c, ell(x - 8 + i * 4, y - 1.2, 2.8, 1.8, i), '#4f7a3a');
  for (const dx of [-6, -1, 4, 8]) fill(c, circ(x + dx, y - 2.6, 1.4), '#f8e6a8');
  paint(c, rect(x - 10, y, 20, 5), '#c0603a', 1, 0.7);
  ink(c, path(x - 8, y + 5, x - 9, y + 10, x - 7, y + 13), 0.9, '#4f7a3a');
}

/** A ginger cat asleep on a balcony under the dark east window. */
function sleepingCat(c) {
  paint(c, rect(226, 189, 30, 4), '#efd7a8', 1, 0.8);
  for (let x = 229; x < 255; x += 4) ink(c, path(x, 193, x, 200), 0.8);
  ink(c, path(226, 200, 256, 200), 1);
  const fur = '#e38a3c';
  paint(c, ell(243, 184, 10, 5.5), fur, 1, 0.8);
  paint(c, poly(229.6, 183, 230.4, 177, 234, 181), fur, 1, 0.6);
  paint(c, poly(234, 180.6, 237.4, 177.4, 238, 182.4), fur, 1, 0.6);
  paint(c, circ(233.6, 185, 4.6), fur, 1, 0.8);
  for (let i = 0; i < 3; i++) ink(c, path(241 + i * 4, 179.4, 242 + i * 4, 184), 1, '#a8541e', 0.8);
  ink(c, shape((k) => { k.moveTo(252, 185); k.quadraticCurveTo(255, 191, 244, 190.4); k.quadraticCurveTo(236, 190.4, 232, 189.4); }), 2.4, fur);
  ink(c, shape((k) => { k.moveTo(230.6, 185); k.quadraticCurveTo(231.6, 186, 232.6, 185); k.moveTo(234.6, 185); k.quadraticCurveTo(235.6, 186, 236.6, 185); }), 0.6);
  fill(c, circ(233.6, 187.2, 0.7), '#c45a4a');
}

/** A lady strolling over the bridge under a vermilion parasol. */
function strollingLady(c) {
  const x = 568;
  paint(c, poly(x - 1, 204, x + 4, 204, x + 10, 231, x - 7, 231), '#2d4c98', 1, 0.8);
  paint(c, rect(x - 1.5, 199, 6, 7), '#2d4c98', 1, 0.6);
  paint(c, circ(x + 1.5, 195.5, 3), '#e8c09a', 1, 0.6);
  fill(c, circ(x - 0.6, 193.6, 2.4), '#3a2418');
  ink(c, path(x + 4, 203, x + 4, 186), 0.8);
  const canopy = shape((k) => { k.ellipse(x + 6, 190, 12, 8, -0.3, Math.PI, TAU); k.closePath(); });
  paint(c, canopy, '#d63628', 1, 0.8);
  for (const dx of [-8, -1, 6]) ink(c, path(x + 3, 182.4, x + 5 + dx, 191 - dx * 0.3), 0.5, '#f6c8b0', 0.8);
  ink(c, path(x + 4, 203, x + 2, 206), 1.2, '#e8c09a');
}

/** A haloed bridge lamp on an iron post. */
function bridgeLamp(c) {
  glow(c, 510, 196, 28, '#ffd27a', 0.5);
  ink(c, path(510, 229, 510, 201), 1.6);
  paint(c, poly(506, 192, 514, 192, 515, 201, 505, 201), '#f7cd6c', 1, 0.9);
  paint(c, poly(503, 192, 510, 186, 517, 192), INK, 1, 0);
  windowGlow(c, 510, 197, 15);
}

function tower(c, on) {
  const shaft = rect(430, 96, 50, 174);
  paint(c, shaft, BRICK, 0.88, 1.1);
  c.save(); c.beginPath(); shaft(c); c.clip();
  ink(c, shape((k) => { for (let y = 100, row = 0; y < 270; y += 5, row++) { k.moveTo(430, y); k.lineTo(480, y); for (let x = 432 + (row % 2) * 4; x < 480; x += 8) { k.moveTo(x, y); k.lineTo(x, y + 5); } } }), 0.5, '#4a1a10', 0.35);
  c.restore();
  hatch(c, shaft, 0.9, 3, 0.12);
  wash(c, rect(468, 96, 12, 174), '#5a2418', 0.35);
  stippleShadow(c, rect(466, 100, 14, 168), 103, 160, '#2a0e08', 0.35);
  for (const x of [430, 474]) ink(c, path(x + 3, 100, x + 3, 268), 0.6, '#f0d6b8', 0.6);
  paint(c, rect(426, 94, 58, 6), STONE, 1, 0.9);
  paint(c, rect(426, 190, 58, 5), STONE, 1, 0.9);
  fill(c, circ(455, 128, 15), '#f4e8c8');
  ink(c, circ(455, 128, 15), 1.4);
  ink(c, circ(455, 128, 12.5), 0.5);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU;
    ink(c, path(455 + Math.sin(a) * 10.5, 128 - Math.cos(a) * 10.5, 455 + Math.sin(a) * 12.5, 128 - Math.cos(a) * 12.5), i % 3 ? 0.6 : 1.2);
  }
  const minutes = on('clock') ? 35 : 0;
  const hand = (a, len, w) => ink(c, path(455, 128, 455 + Math.sin(a) * len, 128 - Math.cos(a) * len), w);
  hand(((10 + minutes / 60) / 12) * TAU, 7, 2.1);
  hand((minutes / 60) * TAU, 11, 1.3);
  fill(c, circ(455, 128, 1.6), INK);
  paint(c, rect(432, 52, 46, 42), '#dccaa6', 0.95, 1);
  for (const x of [436, 450, 464]) paint(c, arch(x, 58, 10, 30), '#2c2433', 0.95, 0.8);
  if (!on('bell')) {
    paint(c, shape((k) => { k.moveTo(450, 83); k.quadraticCurveTo(450, 67, 455, 66); k.quadraticCurveTo(460, 67, 460, 83); k.closePath(); }), '#d9a640', 1, 0.7);
    ink(c, path(452.5, 71, 452.5, 81), 0.9, '#fff0b0', 0.8);
    fill(c, circ(455, 85, 1.8), INK);
  }
  paint(c, rect(426, 46, 58, 7), STONE, 1, 1);
  paint(c, poly(428, 46, 455, 18, 482, 46), '#6f9c87', 0.9, 1);
  hatch(c, poly(455, 18, 482, 46, 455, 46), 0.4, 2.5, 0.35);
  ink(c, path(455, 18, 455, 12), 1);
  paint(c, circ(455, 16, 2.2), '#e8c35a', 1, 0.5);
  if (on('pigeon')) {
    paint(c, poly(441, 185, 433, 188, 440, 189), '#6d6f7a', 1, 0.6);
    paint(c, ell(446, 185, 7, 4.5, -0.15), '#9a9ca6', 1, 0.8);
    wash(c, ell(450, 182, 3, 3), '#5d8a72', 0.7);
    paint(c, circ(452, 179, 3.2), '#9a9ca6', 1, 0.7);
    fill(c, poly(455, 178.5, 458, 179.5, 455, 180.5), '#e0a050');
    fill(c, circ(452.6, 178.4, 0.7), INK);
    ink(c, path(444, 189, 444, 190.5, 447, 189, 447, 190.5), 0.6);
  }
}

function bridge(c, on) {
  const body = poly(496, 272, 502, 240, 548, 228, 600, 234, 600, 272);
  paint(c, body, STONE, 0.95, 1.1);
  hatch(c, body, 0.7, 4, 0.18);
  const opening = shape((k) => { k.moveTo(508, 272); k.ellipse(548, 272, 40, 24, 0, Math.PI, TAU); k.closePath(); });
  paint(c, opening, '#1b3c46', 0.95, 1.1);
  for (let i = 1; i < 12; i++) {
    const t = Math.PI + (i / 12) * Math.PI;
    ink(c, path(548 + Math.cos(t) * 40, 272 + Math.sin(t) * 24, 548 + Math.cos(t) * 47, 272 + Math.sin(t) * 31), 0.7);
  }
  if (on('keystone')) {
    paint(c, poly(540, 236, 556, 236, 553, 252, 543, 252), '#e6d8b8', 1, 1);
    paint(c, poly(548, 238.5, 552, 244, 548, 249.5, 544, 244), '#a14a33', 1, 0.6);
  } else {
    paint(c, poly(543, 240, 553, 240, 551, 251, 545, 251), '#e6d8b8', 1, 1);
  }
  bridgeLamp(c);
  strollingLady(c);
  ink(c, shape((k) => { k.moveTo(500, 233); k.quadraticCurveTo(548, 216, 600, 226); }), 1.2);
  for (let x = 504; x < 600; x += 7) {
    const y = 233 - ((x - 500) / 100) * 7 + Math.sin(((x - 500) / 100) * Math.PI) * -4;
    ink(c, path(x, y + 1, x, y + 9), 0.9);
  }
}

function canal(c, on) {
  fill(c, rect(0, WATER, W, H - WATER), linear(c, 0, WATER, 0, H, ['#3d7d84', '#1f5661', '#113642']));
  wash(c, rect(14, WATER + 2, 272, 64), OCHRE, 0.22);
  wash(c, rect(430, WATER + 2, 50, 90), BRICK, 0.2);
  for (const x of [168, 186]) wash(c, rect(x, 320, 6, 40), '#2d4c98', 0.3);
  ink(c, shape((k) => k.ellipse(548, 272, 40, 24, 0, 0, Math.PI)), 1, '#d4c4a2', 0.35);
  const r = rng(907);
  c.beginPath();
  for (let i = 0; i < 160; i++) {
    const y = WATER + 4 + r() ** 1.2 * 134, x = r() * W, l = 6 + r() * 24;
    c.moveTo(x, y); c.lineTo(x + l, y);
  }
  c.globalAlpha = 0.28; c.strokeStyle = '#eaf2ec'; c.lineWidth = 0.8; c.stroke();
  const d = rng(908);
  c.beginPath();
  for (let i = 0; i < 110; i++) {
    const y = WATER + 6 + d() * 130, x = d() * W, l = 8 + d() * 26;
    c.moveTo(x, y); c.lineTo(x + l, y);
  }
  c.globalAlpha = 0.35; c.strokeStyle = '#0c2a33'; c.stroke(); c.globalAlpha = 1;
  waterShimmer(c, 90, WATER + 3, 510, 132, 912);
  canalTwilightReflections(c);
  for (let i = 0; i < 6; i++) ink(c, path(199 + (i % 2) * 3, 284 + i * 7, 211 + (i % 2) * 3 - i, 284 + i * 7), 1.6, '#ffd98a', 0.6 - i * 0.07);
  // the lamp's trail and gilded near water
  for (let i = 0; i < 6; i++) ink(c, path(505 + (i % 2) * 2 + i * 0.5, 278 + i * 6, 515 + (i % 2) * 2 - i * 0.5, 278 + i * 6), 1.6, '#ffd98a', 0.75 - i * 0.1);
  waterShimmer(c, 280, WATER + 2, 160, 22, 931, '#ffd98a');
  if (!on('reflection')) {
    glow(c, 60, 324, 24, '#ffd27a', 0.35);
    for (let i = 0; i < 7; i++) {
      const y = 302 + i * 6.5, w = 11 - i * 1.2;
      ink(c, path(60 - w / 2 + (i % 2) * 2, y, 60 + w / 2 + (i % 2) * 2, y), 2, '#ffd98a', 0.9 - i * 0.08);
    }
  }
}

/** Peach sky reflections broken into strokes on the water. */
function canalTwilightReflections(c) {
  wash(c, rect(0, WATER + 1, W, 10), '#f6c995', 0.3);
  const r = rng(915);
  c.beginPath();
  for (let i = 0; i < 70; i++) {
    const y = WATER + 4 + r() * 40, x = 250 + r() * 200 - (y - WATER) * 0.4, l = 6 + r() * 18;
    c.moveTo(x, y); c.lineTo(x + l, y);
  }
  c.globalAlpha = 0.3; c.strokeStyle = '#ffd9a8'; c.lineWidth = 1.1; c.stroke(); c.globalAlpha = 1;
}

/** Wake ripples astern and a small bow wave. */
function gondolaWake(c) {
  for (let i = 0; i < 5; i++) {
    const cx = 272 - i * 26, rx = 18 + i * 9, ry = 4 + i * 1.6;
    ink(c, shape((k) => k.ellipse(cx, 360 + i * 1.5, rx, ry, 0, Math.PI * 0.15, Math.PI * 0.85)), 1, '#eaf6ef', 0.42 - i * 0.07);
    ink(c, shape((k) => k.ellipse(cx, 357 + i * 1.5, rx, ry, 0, Math.PI * 1.15, Math.PI * 1.85)), 0.8, '#eaf6ef', 0.3 - i * 0.05);
  }
  for (let i = 0; i < 3; i++) ink(c, path(478 + i * 6, 336 + i * 3, 490 + i * 7, 342 + i * 4), 1, '#eaf6ef', 0.45 - i * 0.12);
}

function gondola(c, on) {
  gondolaWake(c);
  fill(c, ell(380, 366, 92, 7), '#08171d', 0.45);
  const hull = shape((k) => {
    k.moveTo(284, 330); k.quadraticCurveTo(300, 346, 380, 348); k.quadraticCurveTo(450, 348, 474, 330);
    k.quadraticCurveTo(452, 364, 380, 364); k.quadraticCurveTo(306, 362, 284, 330); k.closePath();
  });
  paint(c, hull, '#191514', 1, 1);
  ink(c, shape((k) => { k.moveTo(290, 338); k.quadraticCurveTo(380, 352, 468, 336); }), 1, '#7d6a58', 0.8);
  paint(c, poly(468, 334, 474, 312, 480, 312, 478, 318, 475, 318, 476, 322, 473, 322, 474, 326, 471, 334), '#dcd6c8', 1, 0.8);
  paint(c, rect(366, 340, 30, 6), '#8b2a2a', 1, 0.7);
  paint(c, ell(334, 339, 3, 5), '#6b4a2a', 1, 0.7);
  ink(c, path(302, 340, 305, 324, 309, 340), 2.2, '#1f1f28');
  paint(c, rect(299, 304, 13, 20), '#f2eee4', 1, 0.8);
  for (let y = 307; y < 324; y += 4) ink(c, path(299, y, 312, y), 1.2, '#2a3c80');
  paint(c, circ(305.5, 298, 5), '#e2b58c', 1, 0.7);
  paint(c, ell(305.5, 293, 9, 2.4), '#ead08a', 1, 0.7);
  paint(c, rect(301.5, 288, 8, 5), '#ead08a', 1, 0.7);
  ink(c, path(301.5, 291.5, 309.5, 291.5), 1.1, '#c0392b');
  ink(c, path(310, 309, 318, 313, 322, 316), 2, '#e2b58c');
  if (!on('oar')) {
    ink(c, path(318, 309, 347, 366), 2.4, '#7a5532');
    paint(c, poly(342, 360, 351, 357, 357, 378, 348, 380), '#8b6238', 1, 0.8);
  }
  ink(c, path(404, 346, 404, 311), 1.2);
  paint(c, poly(404, 311, 425, 317, 404, 323), on('pennant') ? '#3d8a4e' : '#c43a2c', 1, 0.8);
  shade(c, shape((k) => { k.moveTo(300, 350); k.quadraticCurveTo(380, 366, 460, 346); k.lineTo(460, 358); k.quadraticCurveTo(380, 368, 300, 356); k.closePath(); }), 0.2, 3);
}
