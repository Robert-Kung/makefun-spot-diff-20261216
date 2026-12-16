// The six engraved plates and the one function that prints them: paper, painting clipped to the
// plate mark, an optional daily light glaze (laid identically on both plates) and the caption.
import { W, H, INNER, paper, plateMark, fill, rect } from './brush.js';
import * as venice from './venice.js';
import * as orrery from './orrery.js';
import * as clockmaker from './clockmaker.js';
import * as ukiyoe from './ukiyoe.js';
import * as conservatory from './conservatory.js';
import * as divingbell from './divingbell.js';

export { W as PLATE_W, H as PLATE_H };
export const PLATES = [venice, orrery, clockmaker, ukiyoe, conservatory, divingbell];

/**
 * Print plate `index` to a new canvas at `scale`. `forged` is the set of difference ids painted
 * in (empty for the ARCHIVE original); `glaze` an optional [colour, alpha, blend] daily light.
 */
export function printPlate(index, forged, scale = 2, glaze = null) {
  const canvas = document.createElement('canvas');
  canvas.width = W * scale; canvas.height = H * scale;
  const c = canvas.getContext('2d');
  c.scale(scale, scale);
  const plate = PLATES[index];
  paper(c);
  c.save();
  c.beginPath(); c.rect(...INNER); c.clip();
  plate.draw(c, (id) => forged.has(id));
  if (glaze) {
    c.globalCompositeOperation = glaze[2];
    fill(c, rect(...INNER), glaze[0], glaze[1]);
    c.globalCompositeOperation = 'source-over';
  }
  c.restore();
  plateMark(c, ...plate.caption);
  return canvas;
}
