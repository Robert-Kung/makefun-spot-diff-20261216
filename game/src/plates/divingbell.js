// Plate VI — Deep-Sea Diving-Bell Museum: an abyssal teal gallery around a riveted brass bell,
// with pressure gauges, a diver's helmet, a squid in spirit, lanternfish and an anchor.
import { W, H, TAU, INK, rng, rect, ell, circ, poly, path, shape, fill, ink, wash, paint, linear, radial, glow, hatch, shade, text,
  sparkle, washGrad, stippleShadow, waterShimmer, windowGlow } from './brush.js';

export const caption = ['Pl. VI — The Bathysphere Gallery, Hall of the Abyss', 'Archive Nº 1898-D'];
export const diffs = [
  { id: 'needle', x: 474, y: 96, r: 20, note: 'Pressure gauge needle reads far too deep', forger: 'clockwright', spectrum: 'raking' },
  { id: 'rivet', x: 328, y: 262, r: 11, note: 'A brass rivet is missing from the band', forger: 'clockwright', spectrum: 'raking' },
  { id: 'bubble', x: 345, y: 187, r: 12, note: 'An extra air bubble behind the porthole', forger: 'reflectionist', spectrum: 'uv' },
  { id: 'tentacle', x: 557, y: 326, r: 18, note: 'Squid tentacle curls the wrong way', forger: 'botanist', spectrum: 'daylight' },
  { id: 'link', x: 125, y: 186, r: 12, note: 'The anchor chain is short one link', forger: 'clockwright', spectrum: 'raking' },
  { id: 'digit', x: 298, y: 356, r: 11, note: 'Depth plaque reads 1270, not 1240', forger: 'calligrapher', spectrum: 'uv' },
  { id: 'glow', x: 100, y: 64, r: 14, note: 'An extra lanternfish glows in the case', forger: 'botanist', spectrum: 'uv' },
  { id: 'grille', x: 504, y: 236, r: 13, note: 'Helmet faceplate grille lost a bar', forger: 'clockwright', spectrum: 'raking' },
  { id: 'rose', x: 127, y: 375, r: 16, note: 'Compass rose missing its north-east point', forger: 'calligrapher', spectrum: 'daylight' },
  { id: 'valve', x: 505, y: 178, r: 12, note: 'Valve wheel recast in brass with six spokes', forger: 'clockwright', spectrum: 'daylight' },
  { id: 'lantern', x: 170, y: 262, r: 16, note: 'Signal lantern burns green, not amber', forger: 'reflectionist', spectrum: 'uv' },
  { id: 'porthole', x: 266, y: 204, r: 11, note: 'Porthole glass reflects a lamp that is not there', forger: 'reflectionist', spectrum: 'uv' },
  { id: 'number', x: 503, y: 302, r: 11, note: 'Helmet stand stencilled Nº 7, not Nº 3', forger: 'calligrapher', spectrum: 'daylight' },
];

const BRASS = '#c99a42', DEEP = '#0c2d3a', TEAL = '#1d5a64', GLASS = '#5fa8a0';

export function draw(c, on) {
  gallery(c, on);
  floor(c, on);
  showcase(c, on);
  anchor(c, on);
  bell(c, on);
  gauges(c, on);
  helmet(c, on);
  squidJar(c, on);
}

function gallery(c, on) {
  fill(c, rect(0, 0, W, H), linear(c, 0, 0, 0, 340, ['#081f2b', DEEP, TEAL]));
  for (const x of [40, 520]) { paint(c, shape((k) => { k.moveTo(x - 30, 340); k.lineTo(x - 30, 170); k.arc(x, 170, 30, Math.PI, 0); k.lineTo(x + 30, 340); k.closePath(); }), '#0a2530', 0.7, 0.8); }
  for (const [x0, x1] of [[210, 150], [300, 300], [390, 470]]) fill(c, poly(x0 - 18, 0, x0 + 18, 0, x1 + 50, 340, x1 - 50, 340), '#bfeee6', 0.06);
  hatch(c, rect(0, 0, W, 340), 0.4, 6, 0.12, 0.6, '#9ad0c8');
  // caustics: shafts of surface light and the rippled net they throw
  for (const [x0, x1] of [[150, 60], [260, 250], [430, 560]]) washGrad(c, poly(x0 - 10, 0, x0 + 10, 0, x1 + 30, 340, x1 - 30, 340), linear(c, 0, 0, 0, 340, ['rgba(200,250,240,0.4)', 'rgba(200,250,240,0)']), 0.4);
  const q = rng(92);
  ink(c, shape((k) => { for (let i = 0; i < 70; i++) { const x = q() * W, y = 14 + q() * 46; k.moveTo(x, y); k.quadraticCurveTo(x + 6, y - 4 + q() * 8, x + 12 + q() * 8, y + q() * 4 - 2); } }), 0.8, '#bff4ea', 0.22);
  waterShimmer(c, 0, 342, W, 60, 93, '#9ad8cc');
  // signal lantern on a wall bracket
  ink(c, path(150, 236, 170, 236, 170, 248), 1.4, '#8a8a80');
  const lit = on('lantern') ? '#5fe08a' : '#ffc45a';
  windowGlow(c, 170, 261, 14, lit);
  paint(c, rect(164, 252, 12, 18), lit, 0.85, 1);
  for (const x of [164, 170, 176]) ink(c, path(x, 252, x, 270), 0.8, '#3a2a10');
  paint(c, poly(162, 252, 178, 252, 174, 246, 166, 246), BRASS, 1, 0.8);
  paint(c, rect(162, 270, 16, 4), BRASS, 1, 0.8);
  const r = rng(91);
  for (let i = 0; i < 26; i++) { const x = r() * W, y = 20 + r() * 300, s = 1 + r() * 2.5; ink(c, circ(x, y, s), 0.6, '#cfeee8', 0.35); }
  // ceiling chain that holds the bell
  for (let y = 12; y < 66; y += 8) ink(c, (y / 8) % 2 ? ell(300, y, 3, 5) : path(300, y - 4, 300, y + 4), 1.6, '#8a8a80');
}

function floor(c, on) {
  fill(c, rect(0, 340, W, 70), linear(c, 0, 340, 0, 410, ['#14424c', '#0a2a34']));
  for (let x = -40; x < W; x += 50) ink(c, path(x, 340, x - 30, 410), 0.6, '#5a9a98', 0.35);
  ink(c, path(0, 362, W, 362), 0.6, '#5a9a98', 0.3);
  ink(c, path(0, 340, W, 340), 1.2);
  // compass rose inlay
  const cx = 110, cy = 380;
  ink(c, ell(cx, cy, 64, 21), 1.4, BRASS);
  ink(c, ell(cx, cy, 58, 19), 0.6, BRASS);
  for (let i = 0; i < 8; i++) {
    if (i === 7 && on('rose')) continue;
    const a = (i / 8) * TAU, l = i % 2 ? 40 : 60, w = 0.22;
    const tip = [cx + Math.cos(a) * l, cy + Math.sin(a) * l * 0.33];
    const s1 = [cx + Math.cos(a + w) * 14, cy + Math.sin(a + w) * 4.6], s2 = [cx + Math.cos(a - w) * 14, cy + Math.sin(a - w) * 4.6];
    paint(c, poly(cx, cy, ...s1, ...tip), i % 2 ? '#e8dcc0' : BRASS, 1, 0.6);
    paint(c, poly(cx, cy, ...s2, ...tip), i % 2 ? '#a89a7a' : '#8a6a28', 1, 0.6);
  }
  paint(c, ell(cx, cy, 5, 1.6), '#c4372b', 1, 0.5);
}

function fish(c, x, y, s, lit) {
  paint(c, shape((k) => { k.moveTo(x - 10 * s, y); k.quadraticCurveTo(x, y - 6 * s, x + 10 * s, y); k.quadraticCurveTo(x, y + 6 * s, x - 10 * s, y); k.moveTo(x - 10 * s, y); k.lineTo(x - 16 * s, y - 5 * s); k.lineTo(x - 16 * s, y + 5 * s); k.closePath(); }), '#1a2a30', 1, 0.7);
  fill(c, circ(x + 6 * s, y - 1, 1.4 * s), '#d8e8e0');
  if (lit) {
    glow(c, x + 2 * s, y + 2 * s, 9 * s, '#7ff0e0', 0.8);
    for (let i = 0; i < 4; i++) fill(c, circ(x - 6 * s + i * 4 * s, y + 3 * s, 1 * s), '#bffff4');
  }
}

function showcase(c, on) {
  fill(c, rect(18, 24, 132, 96), radial(c, 84, 72, 4, 90, ['#12384a', '#061820']));
  fish(c, 50, 54, 1, true);
  fish(c, 82, 96, 0.9, true);
  fish(c, 126, 78, 0.8, false);
  if (on('glow')) fish(c, 101, 64, 0.8, true);
  fill(c, poly(24, 26, 52, 26, 30, 116, 22, 116), '#ffffff', 0.06);
  ink(c, rect(18, 24, 132, 96), 3, BRASS);
  ink(c, rect(16, 22, 136, 100), 0.8);
  paint(c, rect(48, 124, 72, 10), '#d8c08a', 1, 0.8);
  text(c, 'MYCTOPHIDAE', 84, 129, 6.5, INK);
}

function anchor(c, on) {
  const col = '#5a6a6a';
  // chain: a catenary from the wall hook to the anchor ring
  paint(c, circ(196, 138, 4), BRASS, 1, 0.8);
  for (let i = 0; i <= 14; i++) {
    if (i === 8 && on('link')) continue;
    const t = i / 14, x = 192 - t * 117, y = 140 + t * 44 + Math.sin(t * Math.PI) * 22;
    const a = Math.atan2(44 / 14 + Math.cos(t * Math.PI) * 22 * Math.PI / 14, -117 / 14);
    ink(c, i % 2 ? ell(x, y, 5, 2.6, a) : path(x - Math.cos(a) * 5, y - Math.sin(a) * 5, x + Math.cos(a) * 5, y + Math.sin(a) * 5), 1.8, '#8a8a80');
  }
  ink(c, circ(75, 190, 7), 3, col);
  paint(c, rect(70, 196, 10, 94), col, 1, 1);
  paint(c, rect(46, 202, 58, 7), '#6a5030', 1, 1);
  for (const s of [-1, 1]) {
    ink(c, shape((k) => { k.moveTo(75, 290); k.quadraticCurveTo(75 + s * 30, 292, 75 + s * 38, 262); }), 6, col);
    paint(c, poly(75 + s * 38, 256, 75 + s * 46, 270, 75 + s * 30, 268), col, 1, 0.9);
  }
  ink(c, path(72, 200, 72, 286), 0.8, '#c8d8d8', 0.4);
}

function bell(c, on) {
  const body = shape((k) => { k.moveTo(212, 330); k.quadraticCurveTo(222, 200, 230, 130); k.arc(300, 130, 70, Math.PI, 0); k.quadraticCurveTo(378, 200, 388, 330); k.closePath(); });
  fill(c, body, radial(c, 262, 140, 10, 240, ['#f8e0a0', BRASS, '#6a4a18']));
  ink(c, body, 1.4);
  ink(c, shape((k) => { k.moveTo(246, 96); k.quadraticCurveTo(234, 200, 228, 320); }), 3, '#fff6d0', 0.55);
  stippleShadow(c, shape((k) => { k.moveTo(352, 330); k.quadraticCurveTo(366, 200, 356, 90); k.lineTo(400, 120); k.lineTo(400, 330); k.closePath(); }), 301, 260, '#3a2408', 0.3);
  sparkle(c, 268, 86, 5, '#fffbe8');
  hatch(c, shape((k) => { k.moveTo(330, 330); k.quadraticCurveTo(352, 200, 340, 70); k.lineTo(400, 70); k.lineTo(400, 330); k.closePath(); }), 1.3, 3, 0.25);
  paint(c, ell(300, 330, 88, 9), '#5a3e14', 1, 1.2);
  paint(c, rect(292, 56, 16, 6), BRASS, 1, 0.9);
  ink(c, circ(300, 52, 6), 3, BRASS);
  for (const [y, w0, w1] of [[150, 228, 372], [262, 218, 382]]) {
    paint(c, rect(w0, y - 5, w1 - w0, 10), '#a87a2a', 1, 1);
    for (let x = w0 + 14; x < w1 - 6; x += 12) {
      if (y === 262 && x === 328 && on('rivet')) continue;
      fill(c, circ(x, y, 2.4), radial(c, x - 0.8, y - 0.8, 0.2, 3, ['#fff4c0', '#8a6020']));
      ink(c, circ(x, y, 2.4), 0.5);
    }
  }
  for (const x of [262, 338]) {
    fill(c, circ(x, 200, 27), radial(c, x - 6, 194, 2, 30, ['#fff0b0', BRASS, '#5a3a10']));
    ink(c, circ(x, 200, 27), 1.2);
    for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU; fill(c, circ(x + Math.cos(a) * 24, 200 + Math.sin(a) * 24, 1.6), '#6a4a18'); }
    fill(c, circ(x, 200, 20), radial(c, x - 5, 194, 1, 22, ['#a8e0d0', GLASS, '#0e3a40']));
    ink(c, circ(x, 200, 20), 1.2);
    fill(c, ell(x - 7, 192, 6, 3, -0.7), '#ffffff', 0.45);
  }
  if (on('porthole')) { windowGlow(c, 268, 206, 8, '#ffc45a'); sparkle(c, 268, 206, 4.5, '#fff0b8'); }
  const bubbles = [[332, 210, 3], [338, 202, 2.2], [334, 194, 1.6]];
  if (on('bubble')) bubbles.push([345, 186, 3.2]);
  for (const [x, y, s] of bubbles) { ink(c, circ(x, y, s), 0.8, '#e8fff8'); fill(c, circ(x - s * 0.3, y - s * 0.3, s * 0.3), '#ffffff', 0.8); }
  // plinth and depth plaque
  paint(c, rect(222, 336, 156, 34), '#2a3a40', 1, 1.2);
  hatch(c, rect(222, 336, 156, 34), 0, 3, 0.3);
  paint(c, rect(260, 340, 80, 26), '#d8b860', 1, 1);
  ink(c, rect(263, 343, 74, 20), 0.6);
  text(c, 'DESCENT', 300, 348, 5.5, INK);
  const digits = ['1', '2', on('digit') ? '7' : '4', '0'];
  digits.forEach((d, i) => text(c, d, 282 + i * 8, 357, 10, INK));
  text(c, 'FT', 322, 357, 7, INK);
}

function gauge(c, x, y, r, a, red) {
  fill(c, circ(x, y, r + 4), radial(c, x - 4, y - 4, 1, r + 6, ['#fff0b0', BRASS, '#5a3a10']));
  ink(c, circ(x, y, r + 4), 1);
  fill(c, circ(x, y, r), '#f2ead4');
  ink(c, circ(x, y, r), 0.8);
  if (red) ink(c, shape((k) => k.arc(x, y, r - 4, -0.4, 0.75)), 3, '#c4372b', 0.8);
  for (let i = 0; i <= 10; i++) { const t = 2.4 + (i / 10) * 4.6; ink(c, path(x + Math.cos(t) * (r - 6), y + Math.sin(t) * (r - 6), x + Math.cos(t) * (r - 2), y + Math.sin(t) * (r - 2)), i % 5 ? 0.6 : 1.2); }
  ink(c, path(x - Math.cos(a) * 4, y - Math.sin(a) * 4, x + Math.cos(a) * (r - 4), y + Math.sin(a) * (r - 4)), 1.4, '#2a1a10');
  fill(c, circ(x, y, 2), INK);
}

function gauges(c, on) {
  ink(c, path(470, 128, 470, 160, 540, 160, 540, 128), 5, '#7a6a4a');
  ink(c, path(470, 128, 470, 160, 540, 160, 540, 128), 0.8);
  ink(c, path(505, 160, 505, 196), 5, '#7a6a4a');
  const spokes = on('valve') ? 6 : 4;
  ink(c, circ(505, 178, 7), 2.2, on('valve') ? BRASS : '#b83a2a');
  for (let i = 0; i < spokes; i++) { const a = (i / spokes) * TAU + 0.4; ink(c, path(505, 178, 505 + Math.cos(a) * 7, 178 + Math.sin(a) * 7), 1.2, on('valve') ? BRASS : '#b83a2a'); }
  fill(c, circ(505, 178, 1.8), INK);
  gauge(c, 470, 100, 24, on('needle') ? 0.55 : -1.9, true);
  gauge(c, 540, 108, 17, -0.6, false);
  text(c, 'ATMOSPHERES', 470, 112, 4.2, INK);
}

function helmet(c, on) {
  paint(c, rect(486, 276, 28, 64), '#2a3a40', 1, 1);
  paint(c, rect(478, 270, 44, 8), '#3a4a50', 1, 1);
  paint(c, rect(489, 293, 22, 18), '#e8dcb8', 1, 0.7);
  text(c, 'Nº', 495, 303, 6, INK);
  text(c, on('number') ? '7' : '3', 504, 302.5, 13, INK, 'center', 'bold');
  paint(c, poly(468, 254, 532, 254, 542, 272, 458, 272), BRASS, 1, 1.1);
  for (let x = 466; x <= 534; x += 10) fill(c, circ(x, 266, 1.6), '#6a4a18');
  fill(c, circ(500, 230, 28), radial(c, 490, 218, 2, 32, ['#fff2c0', BRASS, '#6a4416']));
  ink(c, circ(500, 230, 28), 1.2);
  for (const x of [476, 524]) { paint(c, circ(x, 228, 7), '#a87a2a', 1, 0.9); fill(c, circ(x, 228, 4.5), GLASS); }
  paint(c, circ(500, 236, 14), '#a87a2a', 1, 1);
  fill(c, circ(500, 236, 11), radial(c, 496, 232, 1, 12, ['#9ad8cc', '#2a6a68', '#0a2a30']));
  const bars = [[494, 225, 494, 247], [500, 225, 500, 247], [506, 225, 506, 247], [489, 236, 511, 236]];
  bars.forEach(([x0, y0, x1, y1], i) => { if (!(i === 2 && on('grille'))) ink(c, path(x0, y0, x1, y1), 1.6, '#3a2a10'); });
  fill(c, ell(490, 214, 7, 3, -0.6), '#ffffff', 0.4);
}

function squidJar(c, on) {
  const jar = rect(534, 212, 54, 150);
  fill(c, jar, linear(c, 534, 0, 588, 0, ['#8aa86a', '#c8c88a', '#6a8a5a']), 0.75);
  paint(c, shape((k) => { k.moveTo(561, 220); k.quadraticCurveTo(576, 250, 568, 290); k.lineTo(554, 290); k.quadraticCurveTo(546, 250, 561, 220); k.closePath(); }), '#d8a08a', 1, 0.9);
  paint(c, poly(561, 222, 548, 236, 574, 236), '#c8907a', 1, 0.7);
  for (const [x, y] of [[558, 284], [564, 284]]) fill(c, circ(x, y, 2), INK);
  const tentacles = [[552, -1], [557, 1], [561, -1], [565, 1], [569, -1]];
  tentacles.forEach(([x, d], i) => {
    const dir = i === 1 && on('tentacle') ? -d : d;
    ink(c, shape((k) => { k.moveTo(x, 290); k.bezierCurveTo(x + d * 4, 310, x - d * 3, 326, x + dir * 2, 336); k.arc(x + dir * 6, 336, 4, Math.PI * (dir > 0 ? 1 : 0), Math.PI * (dir > 0 ? 2.6 : -1.6), dir < 0); }), 1.6, '#b8806a');
  });
  for (let y = 232; y < 290; y += 6) fill(c, circ(556 + (y % 12 ? 0 : 8), y, 1), '#8a4a3a');
  fill(c, poly(538, 216, 546, 216, 542, 358, 538, 358), '#ffffff', 0.25);
  ink(c, jar, 1.2);
  paint(c, rect(530, 204, 62, 10), '#5a4a3a', 1, 1);
  paint(c, rect(532, 362, 58, 8), '#5a4a3a', 1, 1);
  paint(c, rect(542, 372, 38, 10), '#f2e8cc', 1, 0.6);
  text(c, 'LOLIGO · 1898', 561, 377, 4.8, INK);
}
