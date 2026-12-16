// Engraver's brushes shared by every plate: cotton paper, layered watercolour washes, copperplate
// hatching and ink line. Each stroke is placed by its own arguments (no shared random stream), so
// an ARCHIVE plate and its EXHIBIT twin match pixel for pixel except where a forgery is painted.
export const W = 600;
export const H = 432;
export const INK = '#2b1f19';
export const TAU = Math.PI * 2;
export const SERIF = "Georgia, C059, 'Nimbus Roman', 'Liberation Serif', serif";

/** A small deterministic xorshift stream for patterns that must repeat exactly on both plates. */
export function rng(seed) {
  let s = (seed >>> 0) || 0x9e3779b9;
  return () => {
    s ^= s << 13; s ^= s >>> 17; s ^= s << 5;
    return (s >>> 0) / 4294967296;
  };
}

// ---- path builders: each returns (ctx) => adds sub-paths ----
export const rect = (x, y, w, h) => (c) => c.rect(x, y, w, h);
export const ell = (x, y, rx, ry, rot = 0) => (c) => {
  c.moveTo(x + rx * Math.cos(rot), y + rx * Math.sin(rot));
  c.ellipse(x, y, rx, ry, rot, 0, TAU);
};
export const circ = (x, y, r) => ell(x, y, r, r);
export const poly = (...p) => (c) => {
  c.moveTo(p[0], p[1]);
  for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
  c.closePath();
};
export const path = (...p) => (c) => {
  c.moveTo(p[0], p[1]);
  for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
};
/** Window or doorway: straight jambs under a round head. (x, y) is the top of the head. */
export const arch = (x, y, w, h) => (c) => {
  const r = w / 2;
  c.moveTo(x, y + h); c.lineTo(x, y + r); c.arc(x + r, y + r, r, Math.PI, 0); c.lineTo(x + w, y + h); c.closePath();
};
export const curve = (x0, y0, cx, cy, x1, y1) => (c) => { c.moveTo(x0, y0); c.quadraticCurveTo(cx, cy, x1, y1); };
export const bez = (x0, y0, ax, ay, bx, by, x1, y1) => (c) => { c.moveTo(x0, y0); c.bezierCurveTo(ax, ay, bx, by, x1, y1); };
export const many = (...ps) => (c) => ps.forEach((p) => p(c));
/** Free-form path from a callback (moveTo/lineTo/quadraticCurveTo on the context). */
export const shape = (fn) => fn;

function trace(c, p) { c.beginPath(); p(c); }

// ---- paint ----
export function fill(c, p, color, a = 1) {
  c.globalAlpha = a; c.fillStyle = color; trace(c, p); c.fill(); c.globalAlpha = 1;
}
export function ink(c, p, w = 1.1, color = INK, a = 1) {
  c.globalAlpha = a; c.strokeStyle = color; c.lineWidth = w; c.lineJoin = 'round'; c.lineCap = 'round';
  trace(c, p); c.stroke(); c.globalAlpha = 1;
}
const GLAZES = [[0, 0], [0.9, -0.6], [-0.7, 0.8]];
/** Watercolour: three offset translucent glazes, then pigment pooled along the edge. */
export function wash(c, p, color, a = 0.6) {
  for (const [dx, dy] of GLAZES) { c.save(); c.translate(dx, dy); fill(c, p, color, a * 0.45); c.restore(); }
  ink(c, p, 1.5, color, a * 0.4);
}
/** Gouache body colour with a copperplate outline. */
export function paint(c, p, color, a = 0.85, w = 1.1) {
  fill(c, p, color, a);
  ink(c, p, 1.4, color, 0.5);
  if (w > 0) ink(c, p, w);
}
export function linear(c, x0, y0, x1, y1, stops) {
  const g = c.createLinearGradient(x0, y0, x1, y1);
  stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s));
  return g;
}
export function radial(c, x, y, r0, r1, stops) {
  const g = c.createRadialGradient(x, y, r0, x, y, r1);
  stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s));
  return g;
}
/** A soft light: colour fading to nothing at radius r. */
export function glow(c, x, y, r, color, a = 0.7) {
  c.globalAlpha = a; c.fillStyle = radial(c, x, y, 0, r, [color, color + '00']);
  c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.globalAlpha = 1;
}
/** Copperplate hatching: parallel engraved lines clipped to a shape. */
export function hatch(c, p, angle = 0.8, gap = 4, a = 0.3, w = 0.6, color = INK) {
  c.save(); trace(c, p); c.clip();
  c.translate(W / 2, H / 2); c.rotate(angle);
  c.beginPath();
  for (let y = -380; y <= 380; y += gap) { c.moveTo(-380, y); c.lineTo(380, y); }
  c.globalAlpha = a; c.strokeStyle = color; c.lineWidth = w; c.stroke(); c.restore();
}
/** Cross-hatch for deep shadow. */
export function shade(c, p, a = 0.28, gap = 4) { hatch(c, p, 0.8, gap, a); hatch(c, p, -0.8, gap + 1, a * 0.8); }
/** A four-point engraved star. */
export function sparkle(c, x, y, r, color = '#f4e7b8', a = 1) {
  fill(c, poly(x, y - r, x + r * 0.22, y - r * 0.22, x + r, y, x + r * 0.22, y + r * 0.22, x, y + r, x - r * 0.22, y + r * 0.22, x - r, y, x - r * 0.22, y - r * 0.22), color, a);
}
export function text(c, s, x, y, size, color = INK, align = 'center', style = '') {
  c.font = `${style} ${size}px ${SERIF}`; c.fillStyle = color; c.textAlign = align; c.textBaseline = 'middle';
  c.fillText(s, x, y);
}
/** Gear outline: n teeth around (x, y); `skip` leaves one tooth out. */
export function gear(c, x, y, r, n, color, skip = -1, rot = 0) {
  const g = shape((k) => {
    for (let i = 0; i < n; i++) {
      const a = rot + (i / n) * TAU, h = (TAU / n) * 0.25;
      const o = i === skip ? r : r + r * 0.18 + 1.5;
      const pts = [a - h * 1.6, r, a - h, o, a + h, o, a + h * 1.6, r];
      for (let j = 0; j < 8; j += 2) k[i || j ? 'lineTo' : 'moveTo'](x + Math.cos(pts[j]) * pts[j + 1], y + Math.sin(pts[j]) * pts[j + 1]);
    }
    k.closePath();
  });
  paint(c, g, color, 0.95, 0.9);
  fill(c, circ(x, y, r * 0.55), INK, 0.22);
  paint(c, circ(x, y, r * 0.2), '#e8d7a0', 1, 0.7);
}

// ---- the copper plate itself ----
export const INNER = [12, 12, 576, 392];
export function paper(c, base = '#efe2c4') {
  fill(c, rect(0, 0, W, H), base);
  fill(c, rect(0, 0, W, H), radial(c, W / 2, H / 2, 140, 430, ['rgba(255,250,235,0.3)', 'rgba(140,100,55,0.3)']));
  const r = rng(1771);
  c.beginPath();
  for (let i = 0; i < 140; i++) {
    const x = r() * W, y = r() * H, a = r() * TAU, l = 4 + r() * 9;
    c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + 1.5, y + Math.sin(a) * l * 0.5, x + Math.cos(a) * l, y + Math.sin(a) * l);
  }
  c.globalAlpha = 0.09; c.strokeStyle = '#7a5a34'; c.lineWidth = 0.5; c.stroke(); c.globalAlpha = 1;
}
export function plateMark(c, left, right) {
  ink(c, rect(...INNER), 1.4);
  ink(c, rect(7, 7, 586, 402), 0.6, '#7a5a34', 0.45);
  text(c, left, 14, 420, 11, '#3a2c22', 'left', 'italic');
  text(c, right, 586, 420, 10, '#5a4634', 'right');
}
