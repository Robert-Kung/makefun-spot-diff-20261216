// The synced 2.4× brass loupe and the blink comparator, drawn on a plate's overlay canvas.
export const LOUPE_RADIUS = 96;
export const LOUPE_ZOOM = 2.4;

const UV_LENS_TINT = 'rgba(58, 36, 138, 0.08)';

/** Loupe at (x, y) magnifying `source`; under UV, `fluorescent` diffs in the lens glow. */
export function drawSyncedBrassLoupe(ctx, source, x, y, spectrum = 'DAY', fluorescent = []) {
  const r = LOUPE_RADIUS;
  const half = r / LOUPE_ZOOM;

  drawLensShadow(ctx, x, y, r);
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = '#f3ece0';
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(source, x - half, y - half, half * 2, half * 2, x - r, y - r, r * 2, r * 2);
  if (spectrum === 'UV') {
    ctx.fillStyle = UV_LENS_TINT;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
    for (const diff of fluorescent) drawFluorescenceOutline(ctx, x, y, diff);
  }
  if (spectrum === 'RAKE') drawRakingSheen(ctx, x, y, r);
  drawGlassSpecular(ctx, x, y, r);
  ctx.restore();

  drawAngledHandle(ctx, x, y, r);
  drawBrassBezel(ctx, x, y, r, spectrum);
}

/** Set the stroke pen, with an optional glow. */
function pen(ctx, width, color, glow = 'transparent', blur = 0) {
  ctx.lineWidth = width;
  ctx.strokeStyle = color;
  ctx.shadowColor = glow;
  ctx.shadowBlur = blur;
}

function drawLensShadow(ctx, x, y, r) {
  ctx.save();
  ctx.shadowColor = '#17110b88';
  ctx.shadowBlur = 14;
  ctx.shadowOffsetX = 4;
  ctx.shadowOffsetY = 6;
  ctx.fillStyle = '#3a2a14';
  ctx.beginPath();
  ctx.arc(x, y, r + 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawFluorescenceOutline(ctx, x, y, diff) {
  const lx = x + (diff.x - x) * LOUPE_ZOOM;
  const ly = y + (diff.y - y) * LOUPE_ZOOM;
  const ring = diff.r * LOUPE_ZOOM * 0.9;
  ctx.save();
  pen(ctx, 4, 'rgba(120, 246, 255, 0.95)', '#6ff4ff', 16);
  strokeRing(ctx, lx, ly, ring);
  pen(ctx, 2, 'rgba(190, 150, 255, 0.95)', '#a57bff', 16);
  strokeRing(ctx, lx, ly, ring + 6);
  ctx.restore();
}

function drawRakingSheen(ctx, x, y, r) {
  const sheen = ctx.createLinearGradient(x - r, y - r, x + r, y + r);
  sheen.addColorStop(0, 'rgba(255, 236, 170, 0.16)');
  sheen.addColorStop(0.35, 'rgba(255, 236, 170, 0)');
  sheen.addColorStop(1, 'rgba(255, 214, 120, 0.05)');
  ctx.fillStyle = sheen;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  const rim = ctx.createLinearGradient(x - r, y - r, x + r, y + r);
  rim.addColorStop(0, 'rgba(255, 216, 120, 0.95)');
  rim.addColorStop(0.5, 'rgba(255, 216, 120, 0.1)');
  rim.addColorStop(1, 'rgba(255, 190, 90, 0.6)');
  pen(ctx, 7, rim);
  strokeRing(ctx, x, y, r - 3);
}

function drawGlassSpecular(ctx, x, y, r) {
  ctx.lineCap = 'round';
  pen(ctx, 2.5, 'rgba(255, 255, 255, 0.55)');
  strokeRing(ctx, x, y, r - 14, 1.12, 1.45);
  pen(ctx, 1.5, 'rgba(255, 255, 255, 0.28)');
  strokeRing(ctx, x, y, r - 22, 1.18, 1.34);
}

function drawAngledHandle(ctx, x, y, r) {
  const from = r * 0.72;
  const to = r + 56;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.shadowOffsetY = 3;
  pen(ctx, 18, '#5d3f1a', '#17110b66', 6);
  strokeSegment(ctx, x + from, y + from, x + to, y + to);
  pen(ctx, 11, '#c39a4c');
  strokeSegment(ctx, x + from, y + from, x + to, y + to);
  pen(ctx, 2.5, '#f4d98e');
  strokeSegment(ctx, x + from + 3, y + from, x + to - 4, y + to - 7);
  ctx.restore();
}

function drawBrassBezel(ctx, x, y, r, spectrum) {
  const raking = spectrum === 'RAKE';
  ctx.save();
  if (spectrum === 'UV') {
    pen(ctx, 6, 'rgba(155, 115, 255, 0.95)', '#8f6bff', 26);
    strokeRing(ctx, x, y, r + 9);
    pen(ctx, 2, 'rgba(140, 248, 255, 0.95)', '#62f0ff', 14);
    strokeRing(ctx, x, y, r + 14);
  }
  pen(ctx, 11, '#84652f', raking ? '#ffcf6a' : '#130f08aa', raking ? 14 : 5);
  strokeRing(ctx, x, y, r + 1);
  pen(ctx, 5, raking ? '#f2cd74' : '#e1bd69');
  strokeRing(ctx, x, y, r + 1);
  pen(ctx, 1.6, '#fff0bd');
  strokeRing(ctx, x, y, r + 3, 1.05, 1.65);
  ctx.restore();
}

/** Flip the ARCHIVE over the EXHIBIT every 150 ms; `elapsed` is ms since the blink began. */
export function drawBlinkComparator(ctx, archive, elapsed) {
  ctx.save();
  if (Math.floor(elapsed / 150) % 2 === 0) ctx.drawImage(archive, 0, 0, ctx.canvas.width, ctx.canvas.height);
  pen(ctx, 9, '#566be8');
  ctx.strokeRect(5, 5, ctx.canvas.width - 10, ctx.canvas.height - 10);
  ctx.restore();
}

/** Stroke an arc of radius r from `a0` to `a1` half-turns (a full ring by default). */
function strokeRing(ctx, x, y, r, a0 = 0, a1 = 2) {
  ctx.beginPath();
  ctx.arc(x, y, r, Math.PI * a0, Math.PI * a1);
  ctx.stroke();
}

function strokeSegment(ctx, x1, y1, x2, y2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}
