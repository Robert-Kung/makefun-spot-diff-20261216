// Optical instruments: the synced 2.4× brass loupe (Daylight, UV 365 nm and Raking light) and
// the blink comparator. Both draw on a plate's overlay canvas, sampling the painted plate below.
export const LOUPE_RADIUS = 96;
export const LOUPE_ZOOM = 2.4;

const UV_LENS_TINT = 'rgba(58, 36, 138, 0.08)';

/**
 * Draw the loupe at (x, y) on `ctx`, magnifying `source` (the plate canvas). `fluorescent`
 * lists unfound UV diffs in overlay pixels ({x, y, r}); under UV each one inside the lens gets a
 * crisp cyan-violet outline glow while the artwork itself stays untinted and sharp.
 */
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
  ctx.shadowColor = '#6ff4ff';
  ctx.shadowBlur = 16;
  ctx.lineWidth = 4;
  ctx.strokeStyle = 'rgba(120, 246, 255, 0.95)';
  ctx.beginPath();
  ctx.arc(lx, ly, ring, 0, Math.PI * 2);
  ctx.stroke();
  ctx.shadowColor = '#a57bff';
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(190, 150, 255, 0.95)';
  ctx.beginPath();
  ctx.arc(lx, ly, ring + 6, 0, Math.PI * 2);
  ctx.stroke();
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
  ctx.strokeStyle = rim;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(x, y, r - 3, 0, Math.PI * 2);
  ctx.stroke();
}

function drawGlassSpecular(ctx, x, y, r) {
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x, y, r - 14, Math.PI * 1.12, Math.PI * 1.45);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(x, y, r - 22, Math.PI * 1.18, Math.PI * 1.34);
  ctx.stroke();
}

function drawAngledHandle(ctx, x, y, r) {
  const from = r * 0.72;
  const to = r + 56;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.shadowColor = '#17110b66';
  ctx.shadowBlur = 6;
  ctx.shadowOffsetY = 3;
  ctx.lineWidth = 18;
  ctx.strokeStyle = '#5d3f1a';
  strokeSegment(ctx, x + from, y + from, x + to, y + to);
  ctx.shadowColor = 'transparent';
  ctx.lineWidth = 11;
  ctx.strokeStyle = '#c39a4c';
  strokeSegment(ctx, x + from, y + from, x + to, y + to);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#f4d98e';
  strokeSegment(ctx, x + from + 3, y + from, x + to - 4, y + to - 7);
  ctx.restore();
}

function drawBrassBezel(ctx, x, y, r, spectrum) {
  ctx.save();
  if (spectrum === 'UV') {
    ctx.shadowColor = '#8f6bff';
    ctx.shadowBlur = 26;
    ctx.lineWidth = 6;
    ctx.strokeStyle = 'rgba(155, 115, 255, 0.95)';
    strokeRing(ctx, x, y, r + 9);
    ctx.shadowColor = '#62f0ff';
    ctx.shadowBlur = 14;
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(140, 248, 255, 0.95)';
    strokeRing(ctx, x, y, r + 14);
  }
  ctx.shadowColor = spectrum === 'RAKE' ? '#ffcf6a' : '#130f08aa';
  ctx.shadowBlur = spectrum === 'RAKE' ? 14 : 5;
  ctx.lineWidth = 11;
  ctx.strokeStyle = '#84652f';
  strokeRing(ctx, x, y, r + 1);
  ctx.shadowBlur = 0;
  ctx.lineWidth = 5;
  ctx.strokeStyle = spectrum === 'RAKE' ? '#f2cd74' : '#e1bd69';
  strokeRing(ctx, x, y, r + 1);
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = '#fff0bd';
  ctx.beginPath();
  ctx.arc(x, y, r + 3, Math.PI * 1.05, Math.PI * 1.65);
  ctx.stroke();
  ctx.restore();
}

/**
 * The blink comparator: flips the ARCHIVE plate over the EXHIBIT every 150 ms so that every
 * forged detail flickers. `elapsed` is milliseconds since the blink began.
 */
export function drawBlinkComparator(ctx, archive, elapsed) {
  ctx.save();
  if (Math.floor(elapsed / 150) % 2 === 0) ctx.drawImage(archive, 0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.strokeStyle = '#566be8';
  ctx.lineWidth = 9;
  ctx.strokeRect(5, 5, ctx.canvas.width - 10, ctx.canvas.height - 10);
  ctx.restore();
}

function strokeRing(ctx, x, y, r) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
}

function strokeSegment(ctx, x1, y1, x2, y2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}
