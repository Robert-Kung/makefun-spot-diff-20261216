// Plate V — Victorian Botanical Conservatory: an emerald glasshouse of arched ironwork over
// palms, ferns and an orchid stand, with a specimen table, a sundial and a watering can.
import { W, H, TAU, INK, rng, rect, ell, circ, poly, path, shape, fill, ink, wash, paint, linear, radial, glow, hatch, shade, text,
  sparkle, washGrad, stippleShadow, windowGlow } from './brush.js';

export const caption = ['Pl. V — The Palm Stove at Kew Green, from the gallery', 'Archive Nº 1863-B'];
export const diffs = [
  { id: 'petals', x: 372, y: 170, r: 18, note: 'Orchid bloom grew a sixth petal', forger: 'botanist', spectrum: 'daylight' },
  { id: 'strut', x: 190, y: 151, r: 19, note: 'A glazing bar is missing from the roof', forger: 'calligrapher', spectrum: 'raking' },
  { id: 'wing', x: 300, y: 90, r: 17, note: 'Butterfly wings repainted with eyespots', forger: 'botanist', spectrum: 'uv' },
  { id: 'frond', x: 60, y: 293, r: 28, note: 'An extra fern frond has unfurled', forger: 'botanist', spectrum: 'daylight' },
  { id: 'spout', x: 215, y: 337, r: 22, note: 'Watering-can spout tipped downward', forger: 'clockwright', spectrum: 'raking' },
  { id: 'label', x: 500, y: 245, r: 14, note: "A specimen jar's label is missing", forger: 'calligrapher', spectrum: 'uv' },
  { id: 'rim', x: 520, y: 347, r: 20, note: 'Aloe pot rim stripe painted indigo', forger: 'calligrapher', spectrum: 'uv' },
  { id: 'beetle', x: 580, y: 269, r: 12, note: 'A jewel beetle crawls on the table', forger: 'botanist', spectrum: 'daylight' },
  { id: 'shadow', x: 404, y: 341, r: 16, note: 'Sundial shadow points to the wrong hour', forger: 'reflectionist', spectrum: 'raking' },
  { id: 'finch', x: 170, y: 236, r: 17, note: 'A goldfinch flits beneath the palm', forger: 'botanist', spectrum: 'daylight' },
  { id: 'flare', x: 420, y: 70, r: 14, note: 'A false sun-flare glints on the dome glass', forger: 'reflectionist', spectrum: 'uv' },
  { id: 'hygrometer', x: 34, y: 160, r: 13, note: 'Hygrometer needle swung from Humid to Dry', forger: 'clockwright', spectrum: 'raking' },
  { id: 'shears', x: 464, y: 384, r: 20, note: 'Pruning shears lie open, not closed', forger: 'clockwright', spectrum: 'raking' },
];

const IRON = '#e8efe4', JADE = '#3f8a68', LEAF = '#2f6a44', CLAY = '#c4663e';
const CX = 300, CY = 330;

export function draw(c, on) {
  glasshouse(c, on);
  palm(c);
  basket(c);
  floor(c, on);
  beams(c);
  table(c, on);
  orchid(c, on);
  butterfly(c, on);
  fern(c, on);
  sundial(c, on);
  aloe(c, on);
  wateringCan(c, on);
}

function glasshouse(c, on) {
  fill(c, rect(0, 0, W, CY), linear(c, 0, 0, 0, CY, ['#bcdcc8', '#dcecd8', '#a9cfb6']));
  for (const [x, y, rx] of [[120, 120, 90], [420, 80, 110], [520, 200, 80]]) wash(c, ell(x, y, rx, 14), '#ffffff', 0.25);
  // spandrels outside the great arch
  const span = shape((k) => { k.rect(0, 0, W, CY); k.moveTo(CX + 300, CY); k.arc(CX, CY, 300, 0, Math.PI, true); k.closePath(); });
  c.save(); c.beginPath(); span(c); c.clip('evenodd');
  fill(c, rect(0, 0, W, CY), '#2f5a48');
  for (const [x, y] of [[30, 40], [570, 40], [60, 110], [540, 110]]) { ink(c, circ(x, y, 14), 2, IRON); ink(c, circ(x, y, 6), 1.2, IRON); }
  hatch(c, rect(0, 0, W, CY), 0.8, 4, 0.2);
  windowGlow(c, 40, 14, 110, '#fff2c0');
  c.restore();
  // brass hygrometer on the left spandrel
  fill(c, circ(34, 160, 11), '#f2ead4'); ink(c, circ(34, 160, 11), 2.4, '#c9a24a'); ink(c, circ(34, 160, 12.5), 0.6);
  ink(c, shape((k) => k.arc(34, 160, 7.5, 3.6, 5.8)), 2, '#4f8ac8', 0.8);
  const hy = on('hygrometer') ? -0.6 : -2.55;
  ink(c, path(34, 160, 34 + Math.cos(hy) * 9, 160 + Math.sin(hy) * 9), 1.7);
  fill(c, circ(34, 160, 1.5), INK);
  if (on('flare')) { windowGlow(c, 420, 70, 13, '#fff6c8'); sparkle(c, 420, 70, 9, '#fffef4'); sparkle(c, 420, 70, 4, '#fff8d0'); }
  // ribs and glazing bars
  for (let i = 0; i <= 20; i++) {
    const a = Math.PI + (i / 20) * Math.PI, major = i % 2 === 0;
    ink(c, path(CX + Math.cos(a) * 60, CY + Math.sin(a) * 60, CX + Math.cos(a) * 300, CY + Math.sin(a) * 300), major ? 3 : 1.4, IRON);
    if (major) ink(c, path(CX + Math.cos(a) * 60, CY + Math.sin(a) * 60, CX + Math.cos(a) * 300, CY + Math.sin(a) * 300), 0.5, INK, 0.6);
  }
  for (const R of [150, 210, 270]) {
    for (let i = 0; i < 20; i++) {
      if (R === 210 && i === 6 && on('strut')) continue;
      const a0 = Math.PI + (i / 20) * Math.PI, a1 = Math.PI + ((i + 1) / 20) * Math.PI;
      ink(c, shape((k) => k.arc(CX, CY, R, a0, a1)), 1.8, IRON);
      ink(c, shape((k) => k.arc(CX, CY, R + 1, a0, a1)), 0.4, INK, 0.5);
    }
  }
  ink(c, shape((k) => k.arc(CX, CY, 300, Math.PI, TAU)), 5, IRON);
  ink(c, shape((k) => k.arc(CX, CY, 303, Math.PI, TAU)), 0.8);
  ink(c, shape((k) => k.arc(CX, CY, 60, Math.PI, TAU)), 3, IRON);
  for (let i = 0; i < 8; i++) { const a = Math.PI + ((i + 0.5) / 8) * Math.PI; ink(c, circ(CX + Math.cos(a) * 40, CY + Math.sin(a) * 40, 7), 1.2, IRON); }
}

function frond(c, x, y, len, ang, col = LEAF, w = 1) {
  const ex = x + Math.cos(ang) * len, ey = y + Math.sin(ang) * len;
  const mx = x + Math.cos(ang) * len * 0.5 - Math.sin(ang) * len * 0.12, my = y + Math.sin(ang) * len * 0.5 + Math.cos(ang) * len * 0.12;
  ink(c, curveOf(x, y, mx, my, ex, ey), 1.4 * w, '#2a4a2a');
  c.beginPath();
  for (let t = 0.12; t < 0.96; t += 0.07) {
    const px = (1 - t) ** 2 * x + 2 * (1 - t) * t * mx + t * t * ex, py = (1 - t) ** 2 * y + 2 * (1 - t) * t * my + t * t * ey;
    const l = len * 0.22 * Math.sin(t * Math.PI) * w;
    for (const s of [-1, 1]) {
      const a = ang + s * 1.05;
      c.moveTo(px, py); c.quadraticCurveTo(px + Math.cos(a) * l * 0.6, py + Math.sin(a) * l * 0.6, px + Math.cos(a + s * 0.3) * l, py + Math.sin(a + s * 0.3) * l + l * 0.25);
    }
  }
  c.strokeStyle = col; c.lineWidth = 2.2 * w; c.globalAlpha = 0.9; c.stroke(); c.lineWidth = 0.5; c.strokeStyle = INK; c.globalAlpha = 0.5; c.stroke(); c.globalAlpha = 1;
}
const curveOf = (x, y, mx, my, ex, ey) => shape((k) => { k.moveTo(x, y); k.quadraticCurveTo(mx, my, ex, ey); });

/** Sunlight falling through the glass in long graded shafts. */
function beams(c) {
  for (const [x, w] of [[70, 34], [150, 22], [222, 40]]) {
    washGrad(c, poly(x, 0, x + w, 0, x + w + 260, CY + 80, x + 230, CY + 80), linear(c, 0, 0, 0, CY + 80, ['rgba(255,250,214,0.55)', 'rgba(255,250,214,0)']), 0.4);
  }
}

function palm(c) {
  paint(c, shape((k) => { k.moveTo(242, 330); k.quadraticCurveTo(232, 250, 246, 176); k.lineTo(256, 176); k.quadraticCurveTo(246, 250, 258, 330); k.closePath(); }), '#8a6a42', 1, 1);
  for (let y = 186; y < 330; y += 8) ink(c, path(240 + (y - 176) * 0.02, y, 256, y + 3), 0.7);
  stippleShadow(c, rect(249, 180, 9, 150), 251, 110, '#2a1a0a', 0.35);
  for (const a of [-2.9, -2.5, -2.05, -1.6, -1.15, -0.7, -0.3]) frond(c, 251, 176, 110, a, '#3f7a4c', 1.1);
}

function basket(c) {
  ink(c, path(470, 0, 456, 112, 470, 0, 484, 112), 0.8, '#4a4a40');
  paint(c, shape((k) => { k.moveTo(450, 112); k.quadraticCurveTo(470, 140, 490, 112); k.closePath(); }), '#7a5a30', 1, 1);
  hatch(c, shape((k) => { k.moveTo(450, 112); k.quadraticCurveTo(470, 140, 490, 112); k.closePath(); }), 0.8, 2.5, 0.4);
  const r = rng(61);
  for (let v = 0; v < 5; v++) {
    const x0 = 452 + v * 9, len = 40 + r() * 50;
    ink(c, shape((k) => { k.moveTo(x0, 118); k.quadraticCurveTo(x0 + (r() - 0.5) * 30, 118 + len * 0.5, x0 + (r() - 0.5) * 20, 118 + len); }), 1, '#2a4a2a');
    for (let t = 0; t < len; t += 9) fill(c, ell(x0 + (v % 2 ? 3 : -3), 122 + t, 3.5, 2.2, v), '#4f8a4a');
  }
}

function floor(c, on) {
  fill(c, rect(0, CY, W, 80), '#d8c8a8');
  for (let row = 0; row < 5; row++) {
    const y = CY + row * 16;
    for (let col = -1; col < 22; col++) {
      const x = col * 30 + (row % 2) * 15;
      fill(c, poly(x, y + 8, x + 15, y, x + 30, y + 8, x + 15, y + 16), (row + col) % 2 ? '#b8603a' : '#2f6a5a', 0.85);
    }
  }
  hatch(c, rect(0, CY, W, 80), 0.15, 3, 0.15);
  ink(c, path(0, CY, W, CY), 1.2);
  // pruning shears dropped on the tiles: blades and handles hinge on one rivet
  const sh = on('shears') ? 0.32 : 0.04;
  for (const s of [-1, 1]) {
    const a = -0.1 + s * sh;
    ink(c, path(462, 384, 462 + Math.cos(a) * 19, 384 + Math.sin(a) * 19), 2.4, '#a8acb4');
    ink(c, path(462, 384, 462 + Math.cos(a) * 19, 384 + Math.sin(a) * 19), 0.5);
    ink(c, circ(462 - Math.cos(a) * 11, 384 - Math.sin(a) * 11, 3.4), 1.8, '#a8322a');
  }
  fill(c, circ(462, 384, 1.4), INK);
}

function table(c, on) {
  for (const x of [432, 586]) paint(c, rect(x, 276, 7, 56), '#6a4428', 1, 0.9);
  paint(c, poly(424, 262, 596, 262, 600, 276, 420, 276), '#8a5a36', 1, 1);
  const jars = [[450, '#9fc49a', 'Lepidoptera'], [500, '#c8c48a', 'Hirudo'], [550, '#a8c8c0', 'Nepenthes']];
  for (const [x, liquid, name] of jars) {
    fill(c, rect(x - 15, 212, 30, 50), liquid, 0.6);
    ink(c, rect(x - 15, 212, 30, 50), 1);
    paint(c, rect(x - 17, 206, 34, 8), '#5a4a3a', 1, 0.9);
    fill(c, rect(x - 11, 216, 4, 40), '#ffffff', 0.45);
    if (x === 450) { paint(c, ell(x + 2, 228, 7, 4), '#c48a3a', 1, 0.6); ink(c, path(x - 4, 226, x + 8, 230, x - 4, 232), 0.8); }
    if (x === 500) ink(c, shape((k) => { k.moveTo(x - 8, 232); k.bezierCurveTo(x - 2, 220, x + 4, 244, x + 8, 228); }), 2.4, '#5a3a2a');
    if (x === 550) paint(c, shape((k) => { k.moveTo(x - 4, 252); k.quadraticCurveTo(x - 10, 230, x, 222); k.quadraticCurveTo(x + 10, 230, x + 4, 252); k.closePath(); }), '#7a9a3a', 1, 0.7);
    if (!(x === 500 && on('label'))) {
      paint(c, rect(x - 12, 240, 24, 11), '#f4ecd4', 1, 0.6);
      c.font = `italic 4.6px ${"Georgia, serif"}`; c.fillStyle = INK; c.textAlign = 'center'; c.fillText(name, x, 247);
    }
  }
  if (on('finch')) {
    paint(c, ell(170, 237, 7, 4.5, -0.2), '#e8c838', 1, 0.7);
    paint(c, poly(165, 235, 158, 229, 172, 236), '#2a2a2a', 1, 0.5);
    paint(c, poly(164, 238, 156, 242, 164, 240), '#2a2a2a', 1, 0.5);
    paint(c, circ(177, 233, 3.4), '#c4372b', 1, 0.6);
    fill(c, poly(180, 232, 184, 233, 180, 234.5), '#e8d8b0');
    fill(c, circ(178, 232.4, 0.7), INK);
  }
  if (on('beetle')) {
    paint(c, ell(580, 269, 4.5, 3.2), '#2a8a6a', 1, 0.7);
    fill(c, ell(578.5, 268, 1.5, 1), '#bff0d8', 0.8);
    ink(c, path(576, 266, 573, 263, 576, 272, 573, 275, 584, 266, 587, 263, 584, 272, 587, 275), 0.5);
    fill(c, circ(585, 269, 1.6), INK);
  }
}

function orchid(c, on) {
  for (const x of [344, 376]) ink(c, path(x, 274, x - (x - 360) * 0.2, 330), 2, '#5a4a3a');
  paint(c, rect(338, 272, 44, 5), '#6a4428', 1, 0.9);
  paint(c, poly(346, 248, 374, 248, 370, 272, 350, 272), '#f2f2f4', 1, 1);
  ink(c, path(348, 256, 372, 256), 2, '#2f4f9a'); ink(c, path(349, 264, 371, 264), 1, '#2f4f9a');
  for (const [a, l] of [[-0.3, 26], [3.4, 24]]) {
    const lx = 360 + Math.cos(a) * l * 0.5, ly = 246 + Math.sin(a) * 4;
    paint(c, ell(lx, ly, l * 0.5, 4, a), LEAF, 1, 0.8);
    ink(c, path(lx - Math.cos(a) * l * 0.45, ly - Math.sin(a) * l * 0.45, lx + Math.cos(a) * l * 0.45, ly + Math.sin(a) * l * 0.45), 0.5, '#bfe0a8', 0.8);
  }
  ink(c, shape((k) => { k.moveTo(360, 246); k.quadraticCurveTo(346, 200, 360, 176); k.quadraticCurveTo(366, 168, 372, 170); }), 1.4, '#4a6a3a');
  const flower = (x, y, n, s) => {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU - Math.PI / 2;
      paint(c, ell(x + Math.cos(a) * 6 * s, y + Math.sin(a) * 6 * s, 6 * s, 3 * s, a), '#d870b0', 1, 0.6);
    }
    paint(c, ell(x, y + 2 * s, 3.4 * s, 4 * s), '#9a2a6a', 1, 0.6);
    fill(c, circ(x, y - 1, 1.2 * s), '#f4e060');
  };
  flower(372, 170, on('petals') ? 6 : 5, 1);
  flower(352, 196, 5, 0.75);
  for (const [x, y] of [[358, 216], [349, 226]]) paint(c, ell(x, y, 3, 4), '#c890b0', 1, 0.5);
}

function butterfly(c, on) {
  const wingCol = '#e8902a';
  for (const s of [-1, 1]) {
    paint(c, shape((k) => { k.moveTo(300, 88); k.bezierCurveTo(300 + s * 6, 70, 300 + s * 20, 72, 300 + s * 16, 88); k.closePath(); }), wingCol, 1, 0.7);
    paint(c, shape((k) => { k.moveTo(300, 90); k.bezierCurveTo(300 + s * 16, 92, 300 + s * 14, 104, 300 + s * 4, 100); k.closePath(); }), wingCol, 1, 0.7);
    ink(c, shape((k) => { k.moveTo(300 + s * 3, 78); k.quadraticCurveTo(300 + s * 14, 74, 300 + s * 16, 88); }), 1.6, INK);
    if (on('wing')) { fill(c, circ(300 + s * 10, 83, 3), INK); fill(c, circ(300 + s * 10, 83, 1.6), '#3a7ad0'); fill(c, circ(300 + s * 10, 83, 0.6), '#ffffff'); }
    else for (const [dx, dy] of [[8, 80], [12, 86], [9, 96]]) fill(c, circ(300 + s * dx, dy, 1.2), INK);
  }
  ink(c, path(300, 78, 300, 101), 1.6);
  ink(c, path(300, 78, 296, 70, 300, 78, 304, 70), 0.6);
}

function fern(c, on) {
  const fronds = [[-2.5, 52], [-2.1, 58], [-1.7, 50], [-1.3, 56], [-0.9, 54], [-0.5, 46]];
  if (on('frond')) fronds.push([-2.85, 58]);
  for (const [a, l] of fronds) frond(c, 90, 304, l, a, '#4f8a3a', 0.75);
  const pot = poly(62, 312, 118, 312, 110, 366, 70, 366);
  paint(c, pot, CLAY, 1, 1.1);
  shade(c, poly(96, 312, 118, 312, 110, 366, 92, 366), 0.25, 3);
  paint(c, rect(58, 302, 64, 12), '#d4764a', 1, 1.1);
  ink(c, path(60, 308, 120, 308), 2, '#f3e2c0');
  fill(c, ell(90, 368, 30, 4), INK, 0.25);
}

function sundial(c, on) {
  paint(c, rect(394, 346, 20, 46), '#c8c0b0', 1, 1);
  hatch(c, rect(404, 346, 10, 46), 0, 2.5, 0.3);
  paint(c, rect(388, 390, 32, 8), '#b8b0a0', 1, 1);
  paint(c, ell(404, 342, 24, 7), '#d8b060', 1, 1);
  for (let i = 0; i < 12; i++) { const a = Math.PI + (i / 11) * Math.PI; ink(c, path(404 + Math.cos(a) * 17, 342 + Math.sin(a) * 5, 404 + Math.cos(a) * 21, 342 + Math.sin(a) * 6), 0.6); }
  const a = on('shadow') ? -0.5 : 2.5;
  fill(c, poly(404, 342, 404 + Math.cos(a) * 18, 342 + Math.sin(a) * 4 - 1.2, 404 + Math.cos(a) * 18, 342 + Math.sin(a) * 4 + 1.2), '#3a2a1a', 0.75);
  paint(c, poly(404, 342, 404, 330, 414, 342), '#9a7a3a', 1, 0.8);
}

function wateringCan(c, on) {
  fill(c, ell(258, 378, 34, 5), INK, 0.25);
  c.save(); c.translate(234, 352); c.rotate(on('spout') ? -0.55 : 0);
  paint(c, poly(0, -2, -24, -18, -22, -22, 0, -8), '#4f8a5a', 1, 1);
  paint(c, ell(-25, -21, 3, 6, -0.6), '#6aa070', 1, 0.8);
  c.restore();
  paint(c, shape((k) => { k.moveTo(232, 340); k.lineTo(236, 376); k.lineTo(282, 376); k.lineTo(286, 340); k.closePath(); }), '#4f8a5a', 1, 1.1);
  shade(c, poly(266, 340, 286, 340, 282, 376, 266, 376), 0.25, 3);
  paint(c, ell(259, 340, 27, 4), '#3f7a4a', 1, 1);
  ink(c, shape((k) => { k.moveTo(244, 338); k.quadraticCurveTo(262, 318, 280, 338); }), 2.4, '#2f5a38');
  ink(c, path(234, 352, 286, 352), 0.8, '#e8f0e0', 0.6);
}

function aloe(c, on) {
  for (const [a, l] of [[-2.2, 30], [-1.8, 36], [-1.4, 34], [-1.0, 28], [-2.6, 22], [-0.6, 22]]) {
    const ex = 520 + Math.cos(a) * l, ey = 344 + Math.sin(a) * l;
    paint(c, poly(520 - 4, 344, ex, ey, 520 + 4, 344), '#5a9a6a', 1, 0.7);
    ink(c, path(520, 344, 520 + Math.cos(a) * l * 0.85, 344 + Math.sin(a) * l * 0.85), 0.5, '#d8f0c0', 0.7);
  }
  paint(c, poly(504, 350, 536, 350, 531, 384, 509, 384), CLAY, 1, 1.1);
  shade(c, poly(522, 350, 536, 350, 531, 384, 522, 384), 0.25, 3);
  paint(c, rect(500, 341, 40, 10), '#d4764a', 1, 1.1);
  ink(c, path(502, 346, 538, 346), 2, on('rim') ? '#2a3a7a' : '#f3e2c0');
}
