// Plate IV — Ukiyo-e Mountain Teahouse, a woodblock-style print.
import { W, H, TAU, INK, rng, rect, ell, circ, poly, path, shape, fill, ink, wash, paint, linear, hatch, shade,
  washGrad, waterShimmer, windowGlow, glow, clearOf } from './brush.js';

export const caption = ['Pl. IV — Teahouse beneath the Snow Peak, after a woodblock', 'Archive Nº 1851-U'];
export const diffs = [
  { id: 'spout', x: 470, y: 352, r: 30, note: 'Teapot spout reversed to the right', forger: 'clockwright' },
  { id: 'crest', x: 439, y: 291, r: 28, note: 'An extra curling wave crest added', forger: 'reflectionist', uv: true },
  { id: 'seal', x: 564, y: 140, r: 13, note: "The publisher's red seal is missing", forger: 'calligrapher', uv: true },
  { id: 'lantern', x: 160, y: 206, r: 15, note: 'Lantern crest changed from ring to lozenge', forger: 'calligrapher' },
  { id: 'twig', x: 247, y: 58, r: 27, note: 'Extra blossom twig on the cherry bough', forger: 'botanist' },
  { id: 'post', x: 240, y: 253, r: 13, note: 'The drum bridge lost a railing post', forger: 'calligrapher' },
  { id: 'cups', x: 404, y: 370, r: 13, note: 'Only two teacups set on the tray', forger: 'clockwright' },
  { id: 'crane', x: 483, y: 24, r: 23, note: "Crane's far wing raised mid-beat", forger: 'botanist' },
  { id: 'ridge', x: 141, y: 133, r: 14, note: 'Roof ridge given an extra curled end tile', forger: 'calligrapher' },
  { id: 'mon', x: 80, y: 183, r: 11, note: 'Noren crest recut as three fish-scale triangles', forger: 'calligrapher', uv: true },
  { id: 'sun', x: 300, y: 118, r: 15, note: 'The rising sun repainted as a pale moon', forger: 'reflectionist', uv: true },
  { id: 'sail', x: 484, y: 246, r: 21, note: 'The bay sail is rigged on the wrong side', forger: 'clockwright' },
  { id: 'dragonfly', x: 90, y: 350, r: 14, note: 'A dragonfly skims the bay below the teahouse', forger: 'botanist' },
];

const VERM = '#d4452e', PINE = '#2f5f4f', CREAM = '#f1e4c3', SEA = '#2f6170', SNOW = '#fbf6ea';
const deck = (x) => 300 - 38 * (1 - ((x - 220) / 70) ** 2);

export function draw(c, on) {
  sky(c, on);
  mountain(c);
  water(c, on);
  bridge(c, on);
  teahouse(c, on);
  blossoms(c, on);
  crane(c, on);
  cartouche(c, on);
  tray(c, on);
  driftingPetals(c);
}

/** Cherry petals adrift on the breeze, kept off every clue. */
function driftingPetals(c) {
  const r = rng(611);
  for (let i = 0; i < 36; i++) {
    const x = 20 + r() * 560, y = 30 + r() * 330, p = ell(x, y, 2.6 + r() * 1.4, 1.7, r() * TAU);
    if (clearOf(diffs, x, y, 8)) { fill(c, p, '#f6c4cc', 0.9); ink(c, p, 0.4, '#b0505a', 0.6); }
  }
}

/** A koi trailing ripple rings; `dir` 1 swims right, -1 left. */
function koi(c, x, y, dir) {
  for (let i = 0; i < 3; i++) ink(c, ell(x - dir * 4, y, 11 + i * 6, 3 + i * 1.6), 0.7, '#dfeee6', 0.45 - i * 0.12);
  c.save(); c.translate(x, y); c.scale(dir, 1);
  fill(c, poly(-7, 0, -13, -3.6, -11.6, 0, -13, 3.6), '#f08a3a', 0.85);
  fill(c, ell(0, 0, 8, 3), '#fbf3e6', 0.9);
  fill(c, ell(2.4, -0.4, 3.4, 1.8), '#e8562a', 0.9);
  fill(c, ell(-3.4, 0.6, 2.4, 1.3), '#e8562a', 0.9);
  c.restore();
}

function sky(c, on) {
  fill(c, rect(0, 0, W, 260), linear(c, 0, 0, 0, 150, ['#df7a5c', '#eab48c', CREAM]));
  // bokashi: Prussian blue wiped to nothing
  washGrad(c, rect(0, 0, W, 90), linear(c, 0, 0, 0, 90, ['rgba(38,58,108,0.85)', 'rgba(38,58,108,0)']), 0.6);
  ink(c, shape((k) => { for (let y = 6; y < 250; y += 7) { k.moveTo(0, y); k.bezierCurveTo(200, y + 2, 400, y - 2, W, y + 1); } }), 0.5, '#8a5a3a', 0.06);
  if (on('sun')) { fill(c, circ(300, 118, 11), '#f6f0de'); ink(c, circ(300, 118, 11), 0.6, '#b8a888'); }
  else { windowGlow(c, 300, 118, 15, '#ff9a6a'); fill(c, circ(300, 118, 11), VERM); }
  for (const [x, y, w] of [[60, 110, 120], [330, 206, 210], [520, 220, 150]]) {
    const cloud = shape((k) => { k.moveTo(x - w / 2, y); for (let i = 0; i < 5; i++) k.arc(x - w / 2 + w * (i + 0.5) / 5, y, w / 10, Math.PI, 0); k.lineTo(x + w / 2, y + 6); k.lineTo(x - w / 2, y + 6); k.closePath(); });
    paint(c, cloud, SNOW, 0.95, 0.9);
  }
}

function mountain(c) {
  const body = poly(232, 254, 392, 86, 416, 86, 592, 254);
  fill(c, body, linear(c, 0, 90, 0, 254, ['#2e4f64', '#4d7488', '#9bb7ae']));
  ink(c, body, 1.3);
  hatch(c, poly(404, 86, 592, 254, 480, 254), 0.95, 3, 0.16);
  const snow = poly(352, 128, 392, 86, 416, 86, 458, 130, 446, 126, 438, 138, 426, 126, 414, 142, 402, 126, 390, 140, 378, 124, 366, 136);
  paint(c, snow, SNOW, 1, 1);
  for (let i = 0; i < 9; i++) ink(c, path(398 + i * 2, 92, 360 + i * 12, 150 + (i % 3) * 18), 0.6, '#ffffff', 0.35);
  for (const x of [230, 330]) paint(c, poly(x - 90, 256, x - 20, 222, x + 10, 228, x + 80, 256), PINE, 0.95, 1);
  hatch(c, poly(140, 256, 210, 222, 240, 228, 410, 256), 1.2, 3, 0.25);
  const r = rng(44);
  for (let i = 0; i < 26; i++) {
    const x = 150 + r() * 260, y = 238 + r() * 12;
    paint(c, poly(x, y - 9, x + 4, y + 2, x - 4, y + 2), '#1f4436', 1, 0.5);
  }
}

function crest(c, x, y, s) {
  const wave = shape((k) => {
    k.moveTo(x - 24 * s, y + 12 * s);
    k.quadraticCurveTo(x - 20 * s, y - 14 * s, x + 4 * s, y - 14 * s);
    k.quadraticCurveTo(x + 22 * s, y - 12 * s, x + 18 * s, y + 2 * s);
    k.quadraticCurveTo(x + 10 * s, y - 8 * s, x + 2 * s, y - 2 * s);
    k.quadraticCurveTo(x - 4 * s, y + 6 * s, x + 6 * s, y + 12 * s);
    k.closePath();
  });
  paint(c, wave, '#1f4a5e', 1, 1);
  ink(c, shape((k) => { k.moveTo(x - 18 * s, y + 6 * s); k.quadraticCurveTo(x - 14 * s, y - 10 * s, x + 4 * s, y - 10 * s); }), 1.4, SNOW);
  for (let i = 0; i < 4; i++) fill(c, circ(x + (6 + i * 4) * s, y - (13 - i * 2.6) * s, 2.2 * s), SNOW);
  ink(c, shape((k) => { for (let i = 0; i < 5; i++) { const fx = x + (4 + i * 3.4) * s, fy = y - (15 - i * 2.4) * s; k.moveTo(fx, fy); k.quadraticCurveTo(fx + 2 * s, fy - 3 * s, fx + 3.5 * s, fy - 1 * s); } }), 0.9, SNOW);
  ink(c, shape((k) => { k.moveTo(x - 12 * s, y + 10 * s); k.quadraticCurveTo(x - 8 * s, y - 4 * s, x + 2 * s, y - 6 * s); }), 0.7, '#9ac8cc', 0.8);
}

function water(c, on) {
  fill(c, rect(0, 254, W, 150), linear(c, 0, 254, 0, 404, ['#5d8f94', SEA, '#1d4252']));
  for (let y = 262; y < 400; y += 9) {
    ink(c, shape((k) => { k.moveTo(0, y); for (let x = 0; x <= W; x += 30) k.quadraticCurveTo(x + 15, y - 4, x + 30, y); }), 0.7, '#dfeee6', 0.4);
  }
  washGrad(c, rect(0, 254, W, 40), linear(c, 0, 254, 0, 294, ['rgba(20,52,72,0.7)', 'rgba(20,52,72,0)']), 0.5);
  waterShimmer(c, 300, 300, 300, 30, 254, '#eaf6f0');
  for (const x of [320, 380, 500, 560]) crest(c, x, 292, 1);
  if (on('crest')) crest(c, 440, 292, 1);
  koi(c, 176, 378, 1);
  koi(c, 238, 392, -1);
  paint(c, poly(470, 262, 498, 262, 494, 270, 474, 270), '#5a3a26', 1, 0.8);
  paint(c, on('sail') ? poly(484, 260, 484, 232, 468, 258) : poly(484, 260, 484, 232, 500, 258), SNOW, 1, 0.8);
}

function bridge(c, on) {
  const top = shape((k) => { k.moveTo(146, 302); for (let x = 150; x <= 290; x += 5) k.lineTo(x, deck(x)); k.lineTo(294, 302); });
  wash(c, shape((k) => { k.moveTo(150, 306); for (let x = 150; x <= 290; x += 5) k.lineTo(x, 612 - deck(x) - 4); k.lineTo(290, 306); k.closePath(); }), '#d4452e', 0.16);
  ink(c, shape((k) => { for (let x = 150; x <= 290; x += 5) k[x === 150 ? 'moveTo' : 'lineTo'](x, deck(x) + 8); }), 6, VERM);
  ink(c, top, 1.2);
  ink(c, shape((k) => { for (let x = 150; x <= 290; x += 5) k[x === 150 ? 'moveTo' : 'lineTo'](x, deck(x) + 11); }), 1.2);
  for (const x of [168, 272]) { paint(c, rect(x - 3, deck(x) + 11, 6, 302 - deck(x)), VERM, 1, 0.9); }
  ink(c, shape((k) => { for (let x = 156; x <= 284; x += 4) k[x === 156 ? 'moveTo' : 'lineTo'](x, deck(x) - 14); }), 3, VERM);
  ink(c, shape((k) => { for (let x = 156; x <= 284; x += 4) k[x === 156 ? 'moveTo' : 'lineTo'](x, deck(x) - 15.5); }), 0.8);
  for (const x of [160, 180, 200, 220, 240, 260, 280]) {
    if (x === 240 && on('post')) continue;
    paint(c, rect(x - 2.5, deck(x) - 16, 5, 16), VERM, 1, 0.8);
    paint(c, shape((k) => { const y = deck(x) - 16; k.moveTo(x - 3.5, y); k.quadraticCurveTo(x - 4, y - 5, x, y - 8); k.quadraticCurveTo(x + 4, y - 5, x + 3.5, y); k.closePath(); }), '#c99a3a', 1, 0.7);
  }
}

function teahouse(c, on) {
  paint(c, rect(14, 160, 130, 150), CREAM, 1, 1);
  for (const x of [14, 56, 98, 140]) paint(c, rect(x, 160, 5, 150), '#4a3020', 1, 0.6);
  for (const x0 of [19, 61, 103]) {
    for (let i = 1; i < 3; i++) ink(c, path(x0 + (i * 37) / 3, 196, x0 + (i * 37) / 3, 296), 0.8, '#6a5030');
    for (let y = 196; y <= 296; y += 20) ink(c, path(x0, y, x0 + 37, y), 0.8, '#6a5030');
  }
  wash(c, rect(19, 196, 121, 100), '#f8e6b0', 0.35);
  windowGlow(c, 79, 250, 46, '#ffd890');
  paint(c, rect(0, 300, 160, 10), '#6a4428', 1, 1);
  hatch(c, rect(0, 300, 160, 10), 0, 2, 0.4);
  const roof = poly(0, 170, 26, 142, 136, 142, 168, 172, 150, 168, 12, 168);
  paint(c, roof, '#3d4c54', 1, 1.2);
  for (let x = 30; x < 140; x += 6) ink(c, path(x, 144, x - 4, 168), 0.7, '#c9d4d0', 0.5);
  paint(c, rect(26, 136, 110, 7), '#2a343a', 1, 1);
  for (let x = 30; x < 134; x += 5) ink(c, path(x, 137, x, 142), 0.6, '#c9d4d0', 0.6);
  paint(c, poly(22, 144, 22, 132, 30, 128, 30, 140), '#2a343a', 1, 0.9);
  if (on('ridge')) paint(c, shape((k) => { k.moveTo(134, 143); k.lineTo(134, 130); k.quadraticCurveTo(140, 120, 148, 126); k.quadraticCurveTo(142, 128, 144, 134); k.lineTo(142, 143); k.closePath(); }), '#2a343a', 1, 0.9);
  else paint(c, poly(134, 144, 134, 132, 142, 128, 142, 140), '#2a343a', 1, 0.9);
  for (let i = 0; i < 3; i++) paint(c, rect(60 + i * 14, 172, 12, 22), '#2a4a6a', 1, 0.7);
  if (on('mon')) for (const [x, y] of [[80, 178.5], [77, 184], [83, 184]]) fill(c, poly(x, y - 3, x + 3, y + 2, x - 3, y + 2), CREAM);
  else { ink(c, circ(80, 183, 4), 1.4, CREAM); fill(c, circ(80, 183, 1.3), CREAM); }
  glow(c, 160, 206, 40, '#ffb060', 0.4);
  ink(c, path(160, 170, 160, 190), 1);
  paint(c, rect(153, 188, 14, 4), INK, 1, 0);
  paint(c, ell(160, 206, 11, 15), VERM, 1, 1.1);
  for (let i = -2; i <= 2; i++) ink(c, ell(160, 206, Math.abs(i) * 4 + 0.5, 15), 0.4, INK, 0.4);
  paint(c, rect(153, 220, 14, 4), INK, 1, 0);
  windowGlow(c, 160, 206, 18, '#ff9a5a');
  if (on('lantern')) paint(c, poly(160, 199, 166, 206, 160, 213, 154, 206), INK, 1, 0);
  else { ink(c, circ(160, 206, 5.5), 2); fill(c, circ(160, 206, 1.6), INK); }
}

function blossom(c, x, y, s = 1) {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU - Math.PI / 2;
    fill(c, circ(x + Math.cos(a) * 3.2 * s, y + Math.sin(a) * 3.2 * s, 2.6 * s), '#f4bcc4');
  }
  ink(c, circ(x, y, 4.6 * s), 0.4, '#b0505a', 0.5);
  fill(c, circ(x, y, 1.2 * s), '#c0304a');
}

function blossoms(c, on) {
  const bough = '#3a2418';
  ink(c, shape((k) => { k.moveTo(0, 24); k.bezierCurveTo(60, 40, 120, 30, 160, 52); k.quadraticCurveTo(196, 70, 226, 64); }), 5, bough);
  ink(c, shape((k) => { k.moveTo(70, 36); k.quadraticCurveTo(86, 70, 120, 84); k.moveTo(150, 48); k.quadraticCurveTo(160, 26, 186, 18); }), 2.6, bough);
  const r = rng(85);
  for (let i = 0; i < 28; i++) {
    const t = r(), x = 10 + t * 210 + (r() - 0.5) * 18, y = 30 + t * 30 + (r() - 0.5) * 26;
    blossom(c, x, y, 0.9 + r() * 0.4);
  }
  for (const [x, y] of [[96, 66], [118, 84], [172, 22], [186, 18]]) blossom(c, x, y, 1.1);
  if (on('twig')) {
    ink(c, shape((k) => { k.moveTo(224, 64); k.quadraticCurveTo(246, 52, 266, 50); }), 2.2, bough);
    for (const [x, y] of [[240, 56], [254, 50], [266, 52], [248, 64]]) blossom(c, x, y, 1.1);
  }
}

function crane(c, on) {
  const far = on('crane')
    ? poly(486, 34, 474, 6, 486, 12, 500, 32)
    : poly(486, 34, 462, 28, 478, 24, 500, 32);
  paint(c, far, '#e8e2d2', 1, 0.9);
  ink(c, path(470, 26, 472, 22), 1.6);
  paint(c, ell(492, 38, 14, 5, -0.15), SNOW, 1, 1);
  ink(c, shape((k) => { k.moveTo(504, 35); k.quadraticCurveTo(516, 30, 528, 34); }), 1.8);
  fill(c, circ(528, 33, 2.2), VERM);
  ink(c, path(529, 34, 536, 35), 1);
  ink(c, path(479, 40, 458, 46), 1);
  paint(c, poly(488, 38, 500, 36, 516, 56, 506, 54), SNOW, 1, 0.9);
  fill(c, poly(510, 54, 516, 56, 513, 50), INK);
}

function cartouche(c, on) {
  paint(c, rect(548, 18, 32, 104), '#f3e9cf', 1, 1.1);
  ink(c, rect(551, 21, 26, 98), 1, VERM);
  for (let i = 0; i < 7; i++) ink(c, path(560 + (i % 2) * 6, 30 + i * 12, 565 - (i % 3) * 3, 36 + i * 12, 568, 33 + i * 12), 1.6);
  if (!on('seal')) {
    paint(c, rect(557, 133, 14, 14), VERM, 1, 0.6);
    ink(c, path(560, 136, 560, 144, 568, 144, 568, 136, 564, 136, 564, 141), 0.9, CREAM);
  }
}

function tray(c, on) {
  if (on('dragonfly')) {
    for (const s of [-1, 1]) for (const d of [-3, 3]) fill(c, ell(90 + s * 6, 348 + d * 0.6, 6.5, 2, s * (d > 0 ? 0.35 : -0.25)), '#e8f4f0', 0.85);
    ink(c, path(78, 349, 99, 351), 1.8, '#1f4a5e');
    fill(c, circ(100, 351, 1.8), VERM);
  }
  ink(c, shape((k) => { k.moveTo(600, 182); k.quadraticCurveTo(560, 200, 540, 232); }), 4, '#3a2418');
  for (const [x, y] of [[566, 194], [548, 214], [586, 186], [540, 234]]) {
    for (let i = -3; i <= 3; i++) ink(c, path(x, y, x + Math.cos(i * 0.4 - 1.6) * 12, y + Math.sin(i * 0.4 - 1.6) * 12), 1, PINE);
  }
  const felt = rect(290, 334, 310, 76);
  paint(c, felt, '#c4372a', 1, 1.1);
  hatch(c, felt, 0, 3, 0.15);
  for (let x = 292; x < 600; x += 4) ink(c, path(x, 334, x, 338), 0.6, '#f3d6b0', 0.6);
  paint(c, ell(430, 372, 128, 20), '#1d1a1a', 1, 1);
  ink(c, ell(430, 370, 122, 16), 1, '#c9a24a', 0.8);
  const cups = on('cups') ? [340, 372] : [340, 372, 404];
  for (const x of cups) {
    paint(c, poly(x - 8, 362, x + 8, 362, x + 6, 376, x - 6, 376), CREAM, 1, 1);
    fill(c, ell(x, 362, 8, 2.4), '#7a9a5a');
    ink(c, path(x - 7, 368, x + 7, 368), 1, PINE);
  }
  // teapot: spout side set by the forgery
  c.save(); c.translate(470, 356); if (on('spout')) c.scale(-1, 1);
  paint(c, shape((k) => { k.moveTo(-12, -2); k.quadraticCurveTo(-24, -6, -26, -16); k.lineTo(-22, -16); k.quadraticCurveTo(-18, -8, -10, -8); k.closePath(); }), '#3b5a4a', 1, 1);
  ink(c, shape((k) => { k.moveTo(14, -6); k.bezierCurveTo(26, -10, 26, 10, 12, 8); }), 3, '#2a3a30');
  paint(c, ell(0, 2, 16, 13), '#3b5a4a', 1, 1.1);
  shade(c, ell(5, 5, 10, 9), 0.25, 3);
  paint(c, ell(0, -10, 10, 3), '#2a3a30', 1, 0.9);
  paint(c, circ(0, -14, 2.5), '#c9a24a', 1, 0.6);
  ink(c, path(-8, 4, 8, 4), 1, CREAM, 0.7);
  c.restore();
}
