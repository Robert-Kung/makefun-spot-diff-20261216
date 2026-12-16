// Plate III — Antique Clockmaker's Workshop: amber panelling hung with a regulator and a cuckoo
// clock, a tool rack, and a green-baize bench strewn with gears, a pocket watch and an oiler.
import { W, H, TAU, INK, rng, rect, ell, circ, poly, path, arch, shape, fill, ink, wash, paint, linear, radial, glow, hatch, shade, text, gear,
  washGrad, stippleShadow, windowGlow } from './brush.js';

export const caption = ['Pl. III — The Horologer’s Bench, Rue des Horloges', 'Archive Nº 1834-H'];
export const diffs = [
  { id: 'numeral', x: 222, y: 93, r: 14, note: 'Dial shows IV where the maker painted IIII', forger: 'calligrapher', spectrum: 'uv' },
  { id: 'cuckoo', x: 420, y: 68, r: 19, note: 'Cuckoo bird missing from its little door', forger: 'botanist', spectrum: 'daylight' },
  { id: 'wrench', x: 462, y: 302, r: 27, note: "Watchmaker's wrench lies reversed", forger: 'clockwright', spectrum: 'raking' },
  { id: 'crack', x: 150, y: 290, r: 19, note: 'Pocket-watch crystal is cracked', forger: 'clockwright', spectrum: 'raking' },
  { id: 'gear', x: 384, y: 284, r: 15, note: 'Extra brass gear on the baize mat', forger: 'clockwright', spectrum: 'raking' },
  { id: 'stopper', x: 540, y: 246, r: 13, note: 'Inkwell stopper swapped for faceted brass', forger: 'calligrapher', spectrum: 'daylight' },
  { id: 'drop', x: 108, y: 250, r: 12, note: "Oil drop missing from the oiler's spout", forger: 'clockwright', spectrum: 'uv' },
  { id: 'book', x: 77, y: 133, r: 22, note: 'Shelf volume slumped out of line', forger: 'calligrapher', spectrum: 'raking' },
  { id: 'pendulum', x: 200, y: 197, r: 22, note: 'Regulator pendulum rod shortened', forger: 'clockwright', spectrum: 'raking' },
  { id: 'reflect', x: 181, y: 149, r: 13, note: 'Window reflection gone from the regulator glass', forger: 'reflectionist', spectrum: 'uv' },
  { id: 'lens', x: 240, y: 297, r: 12, note: 'Loupe lens tinted amber by a false reflection', forger: 'reflectionist', spectrum: 'daylight' },
  { id: 'candle', x: 122, y: 124, r: 13, note: 'Shelf candle snuffed to a wisp of smoke', forger: 'reflectionist', spectrum: 'uv' },
  { id: 'mouse', x: 567, y: 320, r: 17, note: 'A church mouse nibbles at the bench corner', forger: 'botanist', spectrum: 'daylight' },
];

const OAK = '#8a5428', DARK = '#4a2a14', BRASS = '#cfa14a', BAIZE = '#3f6b4c';

export function draw(c, on) {
  wall(c);
  shelf(c, on);
  regulator(c, on);
  cuckoo(c, on);
  rack(c);
  bench(c, on);
}

function wall(c) {
  fill(c, rect(0, 0, W, H), linear(c, 0, 0, 0, 270, ['#5e3417', '#8b5326', '#a8692f']));
  const r = rng(503);
  for (let x = 0; x < W; x += 58) {
    ink(c, path(x, 0, x, 262), 1, DARK, 0.7);
    c.beginPath();
    for (let i = 0; i < 6; i++) {
      const gx = x + 8 + r() * 42;
      c.moveTo(gx, 0); c.bezierCurveTo(gx + 4, 80, gx - 4, 160, gx + 2, 262);
    }
    c.globalAlpha = 0.18; c.strokeStyle = DARK; c.lineWidth = 0.6; c.stroke(); c.globalAlpha = 1;
  }
  for (const [x, y] of [[33, 190], [146, 60], [262, 200], [358, 112], [474, 216]]) for (let i = 1; i < 4; i++) ink(c, ell(x, y, i * 3, i * 7), 0.6, DARK, 0.35);
  paint(c, rect(0, 226, W, 8), '#6a3a1a', 1, 1);
  glow(c, 300, 250, 240, '#ffd890', 0.35);
  washGrad(c, poly(280, 58, 320, 58, 470, 262, 130, 262), linear(c, 0, 58, 0, 262, ['rgba(255,231,168,0.75)', 'rgba(255,231,168,0)']), 0.45);
  // hanging lamp
  ink(c, path(300, 0, 300, 34), 1.2);
  paint(c, poly(276, 58, 324, 58, 312, 36, 288, 36), '#2f5a3a', 1, 1);
  hatch(c, poly(276, 58, 324, 58, 312, 36, 288, 36), 1.2, 2.5, 0.3);
  fill(c, ell(300, 58, 24, 4), '#fff0c0');
  windowGlow(c, 300, 60, 30, '#ffd890');
}

function shelf(c, on) {
  const books = [[24, 30, '#7a2a24'], [33, 36, '#2f4a6a'], [44, 32, '#6a5a2a'], [56, 38, '#3d5a3a'], [79, 34, '#7a3a2a'], [91, 30, '#2a3a5a'], [102, 36, '#5a2a4a']];
  for (const [x, h, col] of books) {
    const w = x === 56 ? 22 : x === 79 ? 11 : 10;
    if (x === 79 && on('book')) {
      c.save(); c.translate(79, 150); c.rotate(-0.42);
      paint(c, rect(0, -h, w, h), col, 1, 0.9); ink(c, path(0, -h + 6, w, -h + 6, w, -h + 9, 0, -h + 9), 0.6, '#e8c86a');
      c.restore();
    } else {
      paint(c, rect(x, 150 - h, w, h), col, 1, 0.9);
      ink(c, path(x, 150 - h + 6, x + w, 150 - h + 6), 0.6, '#e8c86a');
      ink(c, path(x, 150 - h + 9, x + w, 150 - h + 9), 0.6, '#e8c86a');
    }
  }
  paint(c, rect(14, 150, 120, 6), OAK, 1, 1);
  ink(c, path(30, 156, 40, 170, 110, 170, 120, 156), 1.4, DARK);
  stippleShadow(c, poly(30, 156, 120, 156, 110, 170, 40, 170), 151, 90, '#1a0c06', 0.35);
  // a candle stub at the end of the shelf
  paint(c, ell(122, 149, 8, 2.5), '#c9a24a', 1, 0.7);
  paint(c, rect(119, 132, 6, 17), '#f3ead2', 1, 0.8);
  ink(c, path(122, 132, 122, 129), 0.9);
  if (on('candle')) ink(c, shape((k) => { k.moveTo(122, 129); k.bezierCurveTo(126, 124, 118, 120, 123, 113); }), 0.9, '#d8d0c0', 0.8);
  else {
    windowGlow(c, 122, 125, 10);
    fill(c, shape((k) => { k.moveTo(122, 117); k.quadraticCurveTo(127, 125, 122, 130); k.quadraticCurveTo(117, 125, 122, 117); }), '#ffd770');
    fill(c, ell(122, 126, 1.4, 2.6), '#fff8e0');
  }
  // a framed escapement diagram
  paint(c, rect(30, 30, 80, 60), '#efe2c4', 1, 1.2);
  ink(c, rect(26, 26, 88, 68), 2.5, '#3a2210');
  gear(c, 58, 60, 13, 12, '#d8c08a', -1, 0.1);
  ink(c, path(74, 44, 90, 60, 74, 76), 0.9);
  ink(c, circ(90, 60, 2), 0.8);
}

function regulator(c, on) {
  paint(c, poly(146, 30, 200, 8, 254, 30), DARK, 1, 1.2);
  paint(c, rect(150, 30, 100, 220), OAK, 1, 1.2);
  hatch(c, rect(150, 30, 100, 220), 1.5, 3.5, 0.2);
  washGrad(c, rect(150, 30, 100, 220), linear(c, 150, 0, 250, 0, ['rgba(255,220,150,0.35)', 'rgba(74,42,20,0.5)']), 0.5);
  fill(c, circ(200, 80, 36), '#f4e9cc');
  ink(c, circ(200, 80, 36), 2.4, BRASS); ink(c, circ(200, 80, 37.5), 0.8); ink(c, circ(200, 80, 18), 0.5);
  const roman = ['XII', 'I', 'II', 'III', on('numeral') ? 'IV' : 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  roman.forEach((s, i) => {
    const a = (i / 12) * TAU;
    c.save(); c.translate(200 + Math.sin(a) * 26, 80 - Math.cos(a) * 26); c.rotate(a);
    text(c, s, 0, 0, 7.5, INK);
    c.restore();
  });
  for (let i = 0; i < 60; i++) { const a = (i / 60) * TAU; ink(c, path(200 + Math.sin(a) * 32, 80 - Math.cos(a) * 32, 200 + Math.sin(a) * 34, 80 - Math.cos(a) * 34), 0.5); }
  ink(c, path(200, 80, 214, 70), 2); ink(c, path(200, 80, 196, 52), 1.3); fill(c, circ(200, 80, 2), INK);
  // glazed trunk and pendulum
  fill(c, rect(166, 124, 68, 116), '#2a1a12', 0.9);
  ink(c, rect(166, 124, 68, 116), 1.2, BRASS);
  const bob = on('pendulum') ? 186 : 208;
  ink(c, path(200, 120, 200, bob), 1.4, BRASS);
  fill(c, circ(200, bob, 10), radial(c, 197, bob - 3, 1, 11, ['#fff2b8', BRASS, '#6b4a14']));
  ink(c, circ(200, bob, 10), 0.8);
  for (const x of [178, 222]) ink(c, path(x, 124, x, 230), 1, '#7a5a3a');
  fill(c, poly(170, 128, 190, 128, 172, 236, 168, 236), '#ffffff', 0.08);
  if (!on('reflect')) for (const [x, y] of [[173, 139], [182, 139], [173, 150], [182, 150]]) fill(c, rect(x, y, 7, 9), '#fff6dc', 0.32);
}

function cuckoo(c, on) {
  for (const x of [404, 436]) {
    ink(c, path(x, 140, x, 214), 0.8, '#5a4a2a');
    paint(c, ell(x, 224, 5, 11), '#6a4a1a', 1, 0.8);
    hatch(c, ell(x, 224, 5, 11), 0.7, 2.5, 0.5);
  }
  paint(c, poly(380, 60, 420, 30, 460, 60, 456, 140, 384, 140), '#6b3e1c', 1, 1.2);
  shade(c, poly(436, 46, 460, 60, 456, 140, 436, 140), 0.18, 3);
  paint(c, poly(372, 64, 420, 24, 468, 64, 460, 66, 420, 34, 380, 66), DARK, 1, 1);
  for (const [x, y, a] of [[392, 134, -0.6], [404, 138, -0.2], [436, 138, 0.2], [448, 134, 0.6], [420, 140, 0]]) paint(c, ell(x, y, 5, 9, a + Math.PI / 2), '#3f5a2a', 1, 0.7);
  paint(c, ell(420, 20, 6, 4), '#3f5a2a', 1, 0.7);
  fill(c, circ(420, 105, 16), '#f2e6c6'); ink(c, circ(420, 105, 16), 1.4, BRASS);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; fill(c, circ(420 + Math.sin(a) * 12.5, 105 - Math.cos(a) * 12.5, 0.9), INK); }
  ink(c, path(420, 105, 427, 99), 1.6); ink(c, path(420, 105, 418, 93), 1);
  if (on('cuckoo')) {
    paint(c, arch(413, 60, 14, 18), '#8a5a2a', 1, 1);
    fill(c, circ(424, 71, 1), BRASS);
  } else {
    paint(c, arch(413, 60, 14, 18), '#1a100a', 1, 1);
    paint(c, poly(413, 62, 407, 66, 407, 80, 413, 78), '#8a5a2a', 1, 0.8);
    paint(c, ell(422, 70, 6, 4, -0.3), '#c9b07a', 1, 0.8);
    paint(c, circ(427, 65, 3.4), '#c9b07a', 1, 0.8);
    fill(c, poly(430, 64, 435, 65, 430, 67), '#e0902a');
    fill(c, circ(427.6, 64.4, 0.7), INK);
  }
}

function rack(c) {
  paint(c, rect(490, 24, 98, 170), '#9a6a38', 1, 1);
  for (let y = 34; y < 190; y += 12) for (let x = 498; x < 586; x += 12) fill(c, circ(x + (y % 24 ? 6 : 0), y, 1), DARK, 0.6);
  ink(c, path(510, 40, 510, 120), 2.4, '#9aa0a8'); paint(c, rect(506, 120, 8, 26), '#7a2a1a', 1, 0.8);
  ink(c, path(532, 40, 528, 136, 532, 136, 536, 40), 1.2, '#9aa0a8');
  paint(c, poly(552, 40, 578, 40, 578, 106, 552, 92), '#c8ccd2', 1, 0.9);
  for (let i = 0; i < 9; i++) ink(c, path(552, 94 + i * 1.5 - i * 0.2, 554, 96 + i * 1.4), 0.5);
  paint(c, rect(552, 34, 26, 8), '#6a3a1a', 1, 0.8);
  ink(c, shape((k) => { k.arc(540, 160, 12, Math.PI, 0); k.moveTo(528, 160); k.lineTo(528, 178); k.moveTo(552, 160); k.lineTo(552, 178); }), 1.6, '#9aa0a8');
}

function bench(c, on) {
  const top = poly(20, 262, 580, 262, 598, 334, 2, 334);
  paint(c, top, '#9a6232', 1, 1.2);
  hatch(c, top, 0.05, 4, 0.18);
  paint(c, rect(0, 334, W, 76), '#6a3a1a', 1, 1.2);
  shade(c, rect(0, 334, W, 76), 0.2, 4);
  stippleShadow(c, rect(0, 334, W, 10), 334, 260, '#1a0c06', 0.35);
  for (const x of [60, 240, 420]) { paint(c, rect(x, 346, 130, 46), '#7a4622', 1, 1); paint(c, ell(x + 65, 369, 8, 3), BRASS, 1, 0.7); }
  const mat = poly(62, 268, 520, 268, 534, 326, 50, 326);
  paint(c, mat, BAIZE, 0.95, 1);
  hatch(c, mat, 0.6, 3, 0.12, 0.5, '#d8e8c8');
  glow(c, 300, 290, 160, '#ffe7a8', 0.25);
  // oiler
  paint(c, ell(70, 270, 16, 12), '#b8b0a0', 1, 1);
  shade(c, ell(76, 274, 10, 8), 0.25, 3);
  paint(c, poly(78, 262, 104, 240, 107, 243, 82, 266), '#d8d0c0', 1, 0.9);
  paint(c, ell(70, 260, 8, 3), '#988f80', 1, 0.8);
  if (!on('drop')) {
    fill(c, shape((k) => { k.moveTo(108, 244); k.quadraticCurveTo(112, 252, 108, 254); k.quadraticCurveTo(104, 252, 108, 244); }), '#d8a030');
    fill(c, circ(107, 251, 0.9), '#fff8d0');
  }
  // pocket watch
  ink(c, path(150, 268, 170, 262, 200, 270), 0.9, BRASS);
  paint(c, circ(150, 290, 21), '#d8a840', 1, 1.2);
  paint(c, ell(150, 268, 4, 3), '#d8a840', 1, 0.8);
  fill(c, circ(150, 290, 16), '#f6eed6'); ink(c, circ(150, 290, 16), 0.8);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; ink(c, path(150 + Math.sin(a) * 12, 290 - Math.cos(a) * 12, 150 + Math.sin(a) * 14, 290 - Math.cos(a) * 14), 0.6); }
  ink(c, path(150, 290, 156, 282), 1.2); ink(c, path(150, 290, 142, 293), 1.2);
  fill(c, ell(144, 284, 6, 3, -0.6), '#ffffff', 0.5);
  if (on('crack')) ink(c, path(139, 280, 147, 288, 145, 294, 156, 301, 160, 299, 147, 288, 153, 281), 0.8, '#2b2b2b');
  // loupe
  paint(c, poly(216, 294, 236, 288, 244, 306, 224, 312), '#1e1e22', 1, 1);
  paint(c, ell(240, 297, 4, 10, -0.3), on('lens') ? '#e0a040' : '#5a6a78', 1, 0.8);
  fill(c, ell(239, 294, 1.5, 4, -0.3), '#ffffff', 0.5);
  // gears on the mat
  gear(c, 300, 286, 12, 12, BRASS, -1, 0.2);
  gear(c, 330, 304, 8, 10, '#bfa06a', -1, 0);
  gear(c, 284, 312, 6, 8, BRASS, -1, 0.3);
  if (on('gear')) gear(c, 384, 284, 9, 10, '#d8b060', -1, 0.4);
  // tweezers and screwdriver
  ink(c, path(330, 280, 360, 268, 334, 284), 1.1, '#9aa0a8');
  ink(c, path(178, 316, 210, 320), 1.6, '#9aa0a8'); paint(c, rect(160, 312, 18, 7), '#7a2a1a', 1, 0.7);
  // wrench (jaw end set by the forgery)
  c.save(); c.translate(462, 302); if (on('wrench')) c.scale(-1, 1); c.rotate(-0.25);
  paint(c, rect(-22, -3, 34, 6), '#a8acb4', 1, 1);
  paint(c, shape((k) => { k.moveTo(10, -8); k.lineTo(22, -8); k.lineTo(22, -3); k.lineTo(16, -3); k.lineTo(16, 3); k.lineTo(22, 3); k.lineTo(22, 8); k.lineTo(10, 8); k.closePath(); }), '#a8acb4', 1, 1);
  paint(c, circ(-22, 0, 4), '#a8acb4', 1, 0.9); fill(c, circ(-22, 0, 1.5), INK);
  c.restore();
  if (on('mouse')) {
    paint(c, ell(566, 320, 9, 5.5), '#8a8078', 1, 0.8);
    paint(c, poly(558, 318, 553, 314, 556, 322), '#8a8078', 1, 0.6);
    fill(c, circ(557, 316, 0.9), INK); fill(c, circ(554, 318, 0.8), '#e0a0a0');
    paint(c, circ(561, 313.5, 2.6), '#c8a0a0', 1, 0.6);
    ink(c, shape((k) => { k.moveTo(575, 321); k.quadraticCurveTo(582, 326, 578, 331); }), 0.8, '#6a5a50');
  }
  // inkwell and quill
  paint(c, poly(528, 262, 552, 262, 550, 252, 530, 252), '#2a3a5a', 0.9, 1);
  fill(c, poly(531, 254, 535, 254, 534, 260, 531, 260), '#ffffff', 0.3);
  if (on('stopper')) paint(c, poly(540, 238, 546, 245, 540, 252, 534, 245), '#e0b850', 1, 0.9);
  else paint(c, rect(535, 244, 10, 8), '#8a6a42', 1, 0.9);
  ink(c, path(552, 258, 578, 214), 1, '#e8e0d0');
  fill(c, shape((k) => { k.moveTo(578, 214); k.quadraticCurveTo(590, 222, 566, 240); k.quadraticCurveTo(572, 226, 578, 214); }), '#f2ead8');
}
