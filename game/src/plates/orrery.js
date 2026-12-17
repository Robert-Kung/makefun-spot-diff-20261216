// Plate II — Astronomical Orrery Chamber by candle.
import { W, H, TAU, INK, rng, rect, ell, circ, poly, path, shape, fill, ink, wash, paint, linear, radial, glow, hatch, shade, sparkle, gear,
  washGrad, stippleShadow, windowGlow, clearOf } from './brush.js';

export const caption = ['Pl. II — The Orrery Room of the Royal Observatory', 'Archive Nº 1802-O'];
export const diffs = [
  { id: 'ring', x: 210, y: 243, r: 22, note: 'Saturnine planet given a second ring', forger: 'reflectionist', uv: true },
  { id: 'glyph', x: 395, y: 151, r: 15, note: 'Taurus medallion painted upside down', forger: 'calligrapher' },
  { id: 'tooth', x: 321, y: 336, r: 13, note: 'Brass drive gear is missing a tooth', forger: 'clockwright' },
  { id: 'flame', x: 562, y: 298, r: 18, note: 'Desk candle burns without a flame', forger: 'reflectionist', uv: true },
  { id: 'cap', x: 456, y: 257, r: 15, note: 'Telescope eyepiece capped in brass', forger: 'clockwright' },
  { id: 'star', x: 172, y: 72, r: 34, note: 'Lyre star shifted out of its constellation', forger: 'reflectionist', uv: true },
  { id: 'ledger', x: 420, y: 346, r: 35, note: 'Star ledger shown closed, not open', forger: 'calligrapher' },
  { id: 'needle', x: 500, y: 357, r: 16, note: 'Compass needle swung 70° off north', forger: 'clockwright' },
  { id: 'bob', x: 43, y: 141, r: 14, note: 'Regulator pendulum has lost its bob', forger: 'clockwright' },
  { id: 'comet', x: 382, y: 91, r: 20, note: 'A comet streaks where none was charted', forger: 'reflectionist', uv: true },
  { id: 'moonlet', x: 111, y: 212, r: 11, note: 'The teal world gained a second moon', forger: 'reflectionist' },
  { id: 'moth', x: 532, y: 316, r: 12, note: 'A moth flutters toward the candle', forger: 'botanist' },
  { id: 'owl', x: 78, y: 229, r: 16, note: 'A little owl perches on the celestial globe', forger: 'botanist' },
];

const BRASS = '#c9a24a', GOLD = '#f0dc9a', WALNUT = '#5a3422', NIGHT = '#17204a';

export function draw(c, on) {
  dome(c, on);
  frieze(c, on);
  regulator(c, on);
  globe(c, on);
  orrery(c, on);
  telescope(c, on);
  desk(c, on);
  dustMotes(c);
}

/** Dust motes adrift in the candle-rays, kept off every clue. */
function dustMotes(c) {
  const r = rng(523);
  for (let i = 0; i < 46; i++) {
    const t = r(), x = 570 - t * 330 + (r() - 0.5) * 70, y = 20 + t * 370, s = 0.6 + r() * 0.8;
    if (clearOf(diffs, x, y, 10)) { glow(c, x, y, 4 * s + 2, '#ffe2a0', 0.4); fill(c, circ(x, y, s), '#fff4d0', 0.8); }
  }
}

/** A barn owl roosting on the regulator's pediment. */
function barnOwl(c) {
  const buff = '#d9a860';
  paint(c, ell(67, 27, 5.4, 7), buff, 1, 0.8);
  paint(c, ell(67, 21, 5.6, 4.8), buff, 1, 0.6);
  fill(c, ell(67, 21.4, 4.4, 3.8), '#fbf3e0');
  ink(c, shape((k) => { k.moveTo(62.6, 20); k.quadraticCurveTo(64.8, 16.6, 67, 19.2); k.quadraticCurveTo(69.2, 16.6, 71.4, 20); }), 0.9, '#a06a30');
  for (const x of [65.4, 68.6]) fill(c, circ(x, 21, 0.9), INK);
  fill(c, poly(66.6, 22, 67.4, 22, 67, 23.6), '#c08a50');
  ink(c, path(65.6, 33.6, 65.6, 35, 68.4, 33.6, 68.4, 35), 0.7, '#8a6420');
}

function dome(c, on) {
  fill(c, rect(0, 0, W, H), linear(c, 0, 0, 0, 300, ['#0f1638', NIGHT, '#2a3577']));
  for (let i = -5; i <= 5; i++) {
    ink(c, shape((k) => { k.moveTo(300, -30); k.quadraticCurveTo(300 + i * 75, 60, 300 + i * 62, 140); }), 1, BRASS, 0.3);
  }
  for (const y of [40, 92]) ink(c, shape((k) => { k.moveTo(0, y + 30); k.quadraticCurveTo(300, y - 30, 600, y + 30); }), 0.8, BRASS, 0.25);
  // amber candle-rays beneath every instrument
  c.globalCompositeOperation = 'screen';
  for (const [x0, x1, a] of [[170, 250, 0.16], [290, 350, 0.11]]) {
    fill(c, poly(550, 12, 600, 12, x1, H, x0, H), linear(c, 580, 12, 260, H, ['#ffc46a', '#ffc46a00']), a);
  }
  c.globalCompositeOperation = 'source-over';
  // the Milky Way
  const band = ell(300, 84, 340, 34, -0.16);
  washGrad(c, band, linear(c, 0, 40, 0, 130, ['rgba(200,200,255,0)', 'rgba(214,206,250,0.5)', 'rgba(200,200,255,0)']), 0.5);
  stippleShadow(c, band, 77, 240, '#efe6c4', 0.4);
  const r = rng(77);
  for (let i = 0; i < 70; i++) sparkle(c, r() * 600, 14 + r() * 120, 0.6 + r() * 1.4, '#efe3b4', 0.5 + r() * 0.4);
  // the Lyre: a painted constellation
  const lyre = [[130, 70], [158, 52], [on('star') ? 192 : 178, on('star') ? 62 : 80], [150, 100], [120, 94]];
  ink(c, path(...lyre.flat(), 130, 70), 0.8, GOLD, 0.6);
  for (const [x, y] of lyre) { glow(c, x, y, 7, '#fff1c0', 0.5); sparkle(c, x, y, 4.5, '#fff6d8'); }
  ink(c, path(260, 40, 290, 58, 330, 50, 352, 74), 0.8, GOLD, 0.5);
  for (const [x, y] of [[260, 40], [290, 58], [330, 50], [352, 74]]) sparkle(c, x, y, 3.5, '#fff6d8');
  ink(c, path(470, 30, 500, 48, 540, 40, 528, 74, 500, 48), 0.8, GOLD, 0.5);
  for (const [x, y] of [[470, 30], [500, 48], [540, 40], [528, 74]]) sparkle(c, x, y, 3.5, '#fff6d8');
  glow(c, 300, 240, 210, '#f6c86a', 0.18);
  if (on('comet')) {
    fill(c, poly(394, 95, 364, 80, 366, 84, 393, 99), linear(c, 394, 97, 364, 82, ['#fff6d8', 'rgba(255,246,216,0)']));
    glow(c, 394, 97, 7, '#fff1c0', 0.8);
    sparkle(c, 394, 97, 4.5, '#fffbe8');
  }
}

function glyph(c, x, y, kind, flip) {
  paint(c, circ(x, y, 11), '#2a3577', 1, 0.8);
  ink(c, circ(x, y, 11), 1.2, BRASS);
  c.save(); c.translate(x, y); if (flip) c.rotate(Math.PI);
  const g = {
    aries: shape((k) => { k.moveTo(0, 6); k.lineTo(0, -1); k.arc(-3, -2, 3, 0, Math.PI, true); k.moveTo(0, -1); k.arc(3, -2, 3, Math.PI, 0); }),
    taurus: shape((k) => { k.moveTo(3.5, 2); k.arc(0, 2, 3.5, 0, TAU); k.moveTo(-6, -6); k.quadraticCurveTo(0, 0, 6, -6); }),
    gemini: path(-5, -6, 5, -6, 0, -6, -2, -6, -2, 6, -5, 6, 5, 6, 2, 6, 2, -6),
    leo: shape((k) => { k.arc(-2, 2, 3, 0, TAU); k.moveTo(1, 2); k.quadraticCurveTo(-1, -7, 4, -6); k.quadraticCurveTo(8, -3, 3, 5); }),
    pisces: shape((k) => { k.moveTo(-5, -6); k.quadraticCurveTo(-1, 0, -5, 6); k.moveTo(5, -6); k.quadraticCurveTo(1, 0, 5, 6); k.moveTo(-4, 0); k.lineTo(4, 0); }),
  }[kind];
  ink(c, g, 1.4, GOLD);
  c.restore();
}

function frieze(c, on) {
  paint(c, rect(70, 140, 460, 22), '#232c63', 1, 1);
  hatch(c, rect(70, 140, 460, 22), 0, 3, 0.25, 0.5, BRASS);
  ink(c, path(70, 143, 530, 143), 0.6, BRASS);
  ink(c, path(70, 159, 530, 159), 0.6, BRASS);
  [['aries', 110], ['gemini', 205], ['leo', 300], ['taurus', 395], ['pisces', 490]].forEach(([k, x]) => glyph(c, x, 151, k, k === 'taurus' && on('glyph')));
}

function regulator(c, on) {
  paint(c, rect(18, 36, 50, 130), WALNUT, 1, 1.1);
  hatch(c, rect(18, 36, 50, 130), 1.4, 3, 0.25);
  paint(c, poly(14, 36, 43, 20, 72, 36), WALNUT, 1, 1);
  fill(c, circ(43, 58, 15), '#f2e6c6'); ink(c, circ(43, 58, 15), 1.2, BRASS); ink(c, circ(43, 58, 15), 0.6);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; ink(c, path(43 + Math.sin(a) * 11, 58 - Math.cos(a) * 11, 43 + Math.sin(a) * 13, 58 - Math.cos(a) * 13), 0.7); }
  ink(c, path(43, 58, 43, 48), 1); ink(c, path(43, 58, 50, 61), 1.4);
  wash(c, rect(26, 80, 34, 78), '#1a1430', 0.8);
  ink(c, rect(26, 80, 34, 78), 0.8, BRASS);
  ink(c, path(43, 82, 43, on('bob') ? 150 : 134), 1.2, BRASS);
  if (!on('bob')) { fill(c, circ(43, 141, 8), radial(c, 40, 138, 1, 9, ['#fff0b0', BRASS, '#6b4c1a'])); ink(c, circ(43, 141, 8), 0.8); }
  ink(c, path(30, 84, 30, 154), 0.6, '#ffffff', 0.25);
  barnOwl(c);
}

function globe(c, on) {
  for (const [x0, x1] of [[60, 40], [96, 116], [78, 78]]) ink(c, path(78, 336, x0 + (x1 - x0) * 0.3, 360, x1, 398), 2.4, WALNUT);
  paint(c, ell(78, 336, 22, 5), WALNUT, 1, 0.9);
  ink(c, path(78, 328, 78, 336), 3, BRASS);
  const g = circ(78, 290, 38);
  fill(c, g, radial(c, 66, 276, 4, 42, ['#5c78b0', '#2c3f7a', '#141c44']));
  c.save(); c.beginPath(); g(c); c.clip();
  for (let i = -3; i <= 3; i++) ink(c, ell(78, 290, Math.abs(i) * 12 + 0.5, 38), 0.5, GOLD, 0.45);
  for (let i = -2; i <= 2; i++) ink(c, path(30, 290 + i * 13, 126, 290 + i * 13), 0.5, GOLD, 0.45);
  ink(c, path(60, 270, 72, 282, 90, 278, 98, 300, 80, 306), 0.8, GOLD, 0.8);
  for (const [x, y] of [[60, 270], [72, 282], [90, 278], [98, 300], [80, 306]]) sparkle(c, x, y, 2.5, '#fff6d8');
  shade(c, shape((k) => { k.arc(78, 290, 38, -0.6, 1.9); k.arc(70, 284, 34, 1.9, -0.6, true); }), 0.3, 3);
  c.restore();
  ink(c, g, 1.2);
  ink(c, ell(78, 290, 46, 46, 0.4), 2.6, BRASS);
  ink(c, shape((k) => k.arc(78, 290, 46, 3.6, 4.4)), 1, '#fff4c8', 0.9);
  sparkle(c, 46, 258, 3.5, '#fffbe8');
  if (on('owl')) {
    paint(c, ell(78, 233, 7, 9), '#8a6a4a', 1, 0.8);
    stippleShadow(c, ell(79, 236, 5, 6), 79, 30, '#3a2410', 0.6);
    paint(c, circ(78, 223, 6), '#9a7a52', 1, 0.8);
    for (const x of [75.5, 80.5]) { fill(c, circ(x, 223, 2.2), '#f4e0a0'); fill(c, circ(x, 223, 1), INK); }
    fill(c, poly(77, 225, 79, 225, 78, 227.5), '#e0a050');
    ink(c, path(73, 218, 74, 215, 76, 218, 80, 218, 82, 215, 83, 218), 0.8);
  }
  ink(c, shape((k) => k.ellipse(78, 290, 46, 46, 0.4, 0, TAU)), 0.6);
}

function orrery(c, on) {
  const cx = 300, cy = 228;
  for (const [x0, x1] of [[270, 228], [330, 372], [300, 300]]) ink(c, path(300, 330, x0, 360, x1, 396), 3, '#6b4c1a');
  ink(c, path(cx, cy, cx, 330), 4, BRASS);
  ink(c, path(cx - 1.5, cy, cx - 1.5, 330), 1, '#fff0b0', 0.6);
  gear(c, 300, 350, 22, 14, BRASS, on('tooth') ? 1 : -1, -1.05);
  const orbits = [[60, 0.4, '#5b86c6', 5.5], [105, 2.6, '#d2a860', 8.5], [150, -0.5, '#c4553a', 6.5], [200, 3.6, '#4f9a90', 7.5]];
  for (const [rx] of orbits) { ink(c, ell(cx, cy, rx, rx * 0.28), 1.6, BRASS, 0.9); ink(c, ell(cx, cy, rx, rx * 0.28), 0.5); }
  glow(c, cx, cy, 70, '#ffcf6a', 0.55);
  windowGlow(c, cx, cy, 44, '#ffcf6a');
  fill(c, circ(cx, cy, 22), radial(c, cx - 7, cy - 7, 2, 24, ['#fff8d0', '#f4c04a', '#b8741e']));
  ink(c, circ(cx, cy, 22), 1.1);
  sparkle(c, cx - 8, cy - 8, 5, '#fffbe8');
  for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; ink(c, path(cx + Math.cos(a) * 25, cy + Math.sin(a) * 25, cx + Math.cos(a) * 31, cy + Math.sin(a) * 31), 1.2, '#f4c04a', 0.8); }
  orbits.forEach(([rx, a, col, pr], i) => {
    const x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * rx * 0.28;
    ink(c, path(cx, cy + 12, x, y + 10, x, y), 1, BRASS);
    if (i === 1) {
      ink(c, ell(x, y, pr * 2.1, pr * 0.6, -0.25), 1.6, '#e8d08a');
      if (on('ring')) ink(c, ell(x, y, pr * 2.45, pr * 0.8, -0.25), 1.2, '#b88a3a');
    }
    fill(c, circ(x, y, pr), radial(c, x - pr * 0.4, y - pr * 0.4, 0.5, pr * 1.2, ['#fff4d8', col, '#1a1a2a']));
    ink(c, circ(x, y, pr), 0.8);
    if (i === 1) ink(c, shape((k) => k.ellipse(x, y, pr * 2.1, pr * 0.6, -0.25, 0.15, Math.PI - 0.15)), 1.6, '#e8d08a');
    if (i === 3) {
      ink(c, circ(x, y, 13), 0.5, BRASS); fill(c, circ(x + 12, y - 4, 2), '#e8e0c8');
      if (on('moonlet')) { paint(c, circ(x - 10, y + 9, 3), '#d8cfa8', 1, 0.6); ink(c, circ(x - 10, y + 9, 5.5), 0.6, BRASS); }
    }
  });
}

function telescope(c, on) {
  ink(c, path(520, 218, 520, 356), 4, WALNUT);
  ink(c, path(504, 230, 520, 214, 536, 230), 2, BRASS);
  const tube = poly(470, 256, 462, 244, 582, 150, 594, 164);
  paint(c, tube, BRASS, 1, 1);
  fill(c, tube, linear(c, 466, 244, 476, 258, ['rgba(255,245,200,0.55)', 'rgba(60,30,0,0.3)']));
  for (const t of [0.3, 0.55, 0.8]) {
    const x = 466 + t * 122, y = 250 - t * 93;
    ink(c, path(x - 5, y - 7, x + 5, y + 7), 2.2, '#8a6420');
  }
  ink(c, path(470, 250, 584, 160), 1.4, '#fff6d0', 0.75);
  sparkle(c, 540, 191, 4, '#fffbe8');
  paint(c, poly(458, 262, 452, 254, 466, 244, 472, 252), '#8a6420', 1, 0.9);
  if (on('cap')) paint(c, poly(456, 266, 448, 256, 454, 250, 463, 259), '#e0b850', 1, 0.9);
  else fill(c, ell(455, 258, 3, 4.5, -0.9), '#0c0c18');
}

function desk(c, on) {
  paint(c, rect(380, 356, 220, 14), '#7a4a2c', 1, 1.1);
  paint(c, rect(386, 370, 214, 40), WALNUT, 1, 1);
  hatch(c, rect(386, 370, 214, 40), 0, 3, 0.3);
  stippleShadow(c, rect(386, 370, 214, 10), 81, 160, '#1a0c06', 0.25);
  for (const x of [420, 520]) { ink(c, rect(x - 26, 378, 52, 22), 0.8, BRASS); fill(c, circ(x, 389, 2.5), BRASS); }
  if (on('ledger')) {
    paint(c, poly(392, 352, 444, 352, 448, 342, 398, 342), '#6a2a24', 1, 1);
    paint(c, rect(392, 352, 56, 5), '#efe2c0', 1, 0.6);
    ink(c, path(398, 347, 444, 347), 0.8, GOLD);
  } else {
    paint(c, poly(388, 356, 420, 352, 420, 336, 392, 340), '#f2e7c8', 1, 0.9);
    paint(c, poly(420, 352, 452, 356, 448, 340, 420, 336), '#f2e7c8', 1, 0.9);
    for (let i = 0; i < 4; i++) { ink(c, path(395, 343 + i * 3, 415, 340 + i * 3), 0.5, INK, 0.6); ink(c, path(425, 340 + i * 3, 444, 343 + i * 3), 0.5, INK, 0.6); }
    sparkle(c, 433, 346, 2, '#7a5a20');
  }
  paint(c, ell(500, 357, 14, 6), '#a8822e', 1, 0.9);
  fill(c, ell(500, 356, 11, 4.4), '#f2e8cc');
  ink(c, ell(500, 356, 11, 4.4), 0.6);
  const a = on('needle') ? 1.25 : 0;
  ink(c, path(500 - Math.sin(a) * 9, 356 + Math.cos(a) * 3.6, 500, 356), 1.6, '#2a3577');
  ink(c, path(500, 356, 500 + Math.sin(a) * 9, 356 - Math.cos(a) * 3.6), 1.6, '#c4372b');
  if (on('moth')) {
    for (const s of [-1, 1]) paint(c, ell(532 + s * 5, 315, 5.5, 3.4, s * 0.5), '#e8dcc0', 1, 0.6);
    ink(c, path(532, 311, 532, 321), 1.6);
    ink(c, path(532, 311, 529, 307, 532, 311, 535, 307), 0.5);
  }
  paint(c, ell(562, 356, 14, 4), BRASS, 1, 0.9);
  paint(c, rect(556, 312, 12, 44), '#f3ead2', 1, 0.9);
  wash(c, rect(563, 314, 5, 40), '#c8b890', 0.5);
  ink(c, path(562, 312, 562, 308), 1);
  if (!on('flame')) {
    glow(c, 562, 298, 17, '#ffcf6a', 0.7);
    windowGlow(c, 562, 299, 15);
    fill(c, shape((k) => { k.moveTo(562, 286); k.quadraticCurveTo(570, 300, 562, 308); k.quadraticCurveTo(554, 300, 562, 286); }), '#ffd770');
    fill(c, ell(562, 302, 2, 4), '#fff8e0');
  }
}
