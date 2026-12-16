// Ink laid over the plates: the vermilion ring stamped on every find, the grey strike of a
// miss, and the gold quadrant radar of the sonar hint. All coordinates are overlay pixels.
const VERMILION = '#D63628';

/**
 * A hand-pressed double ring with a numbered badge. `pop` (0..1) is the stamp's landing:
 * it starts large and settles to its final size.
 */
export function drawVermilionStamp(ctx, diff, number, scale = 1, pop = 1) {
  const radius = Math.max(15, Math.min(diff.r * scale * 0.72, 26)) * (1 + (1 - pop) * 0.6);
  ctx.save();
  ctx.translate(diff.x * scale, diff.y * scale);
  ctx.rotate(Math.sin(number * 12.7) * 0.055);
  ctx.globalAlpha = 0.35 + 0.65 * pop;

  ctx.strokeStyle = 'rgba(248, 242, 230, 0.85)';
  ctx.lineWidth = 10;
  strokeCircle(ctx, 0, 0, radius);
  ctx.strokeStyle = VERMILION;
  ctx.lineWidth = 5.5;
  strokeCircle(ctx, 0, 0, radius);
  ctx.lineWidth = 2.5;
  strokeCircle(ctx, 1.5, -1, radius - 5);

  ctx.fillStyle = VERMILION;
  for (const [dx, dy, dot] of [[0.64, -0.64, 1.5], [-0.68, 0.54, 1.1], [0.32, 0.79, 1]]) {
    ctx.beginPath();
    ctx.arc(dx * radius, dy * radius, dot, 0, Math.PI * 2);
    ctx.fill();
  }

  const bx = radius * 0.7;
  const by = -radius * 0.8;
  ctx.shadowColor = '#20160f88';
  ctx.shadowBlur = 4;
  ctx.beginPath();
  ctx.roundRect(bx - 15, by - 15, 30, 30, 15);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = '#f8e8c8';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 19px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(number), bx, by + 0.5);
  ctx.restore();
}

/** A fading grey cross where a click found nothing; `age` runs 0..1. */
export function drawMissStrike(ctx, x, y, age) {
  const arm = 14;
  ctx.save();
  ctx.globalAlpha = Math.max(0, 1 - age);
  ctx.strokeStyle = '#4b4038';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - arm, y - arm);
  ctx.lineTo(x + arm, y + arm);
  ctx.moveTo(x + arm, y - arm);
  ctx.lineTo(x - arm, y + arm);
  ctx.stroke();
  ctx.restore();
}

/** The sonar: a dashed gold frame on quadrant `quadrant` (0..3) with rings pulsing at phase `t`. */
export function drawQuadrantSonar(ctx, width, height, quadrant, t) {
  const left = (quadrant % 2) * width / 2;
  const top = Math.floor(quadrant / 2) * height / 2;
  const cx = left + width / 4;
  const cy = top + height / 4;
  const phase = t % 1;
  ctx.save();
  ctx.shadowColor = '#F6C94E';
  ctx.shadowBlur = 12;
  ctx.strokeStyle = 'rgba(246, 201, 78, 0.95)';
  ctx.lineWidth = 3.5;
  ctx.setLineDash([12, 7]);
  ctx.strokeRect(left + 14, top + 14, width / 2 - 28, height / 2 - 28);
  ctx.setLineDash([]);
  ctx.shadowBlur = 8;
  for (const [i, colour] of [[0, 'rgba(246, 201, 78, 0.9)'], [1, 'rgba(214, 54, 40, 0.55)']]) {
    ctx.strokeStyle = colour;
    ctx.lineWidth = i ? 2 : 2.5;
    strokeCircle(ctx, cx, cy, 22 + phase * 62 - i * 14);
  }
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#F6C94E';
  ctx.beginPath();
  ctx.roundRect(left + 20, top + 20, 168, 36, 6);
  ctx.fill();
  ctx.fillStyle = '#17204a';
  ctx.font = 'bold 20px Arial';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(`SONAR · Q${quadrant + 1}`, left + 32, top + 39);
  ctx.restore();
}

function strokeCircle(ctx, x, y, r) {
  ctx.beginPath();
  ctx.arc(x, y, Math.max(1, r), 0, Math.PI * 2);
  ctx.stroke();
}
