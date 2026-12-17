// The six engraved plates and the function that prints them.
import { W, H, INNER, paper, plateMark, fill, rect, radial, engravedVignette } from './brush.js';
import * as venice from './venice.js';
import * as orrery from './orrery.js';
import * as clockmaker from './clockmaker.js';
import * as ukiyoe from './ukiyoe.js';
import * as conservatory from './conservatory.js';
import * as divingbell from './divingbell.js';

export { W as PLATE_W, H as PLATE_H };
export const PLATES = [venice, orrery, clockmaker, ukiyoe, conservatory, divingbell];

/** Print plate `index` with the `forged` diff ids painted in, under an optional wing glaze. */
export function printPlate(index, forged, scale = 2, glaze = null) {
  const canvas = document.createElement('canvas');
  canvas.width = W * scale; canvas.height = H * scale;
  const c = canvas.getContext('2d');
  c.scale(scale, scale);
  const plate = PLATES[index];
  const g = glaze && (glaze.glaze || glaze);
  paper(c);
  c.save();
  c.beginPath(); c.rect(...INNER); c.clip();
  plate.draw(c, (id) => forged.has(id));
  engravedVignette(c);
  if (g) {
    c.globalCompositeOperation = g[2];
    fill(c, rect(...INNER), g[0], g[1]);
    c.globalCompositeOperation = 'source-over';
    if (g[3]) fill(c, rect(...INNER), radial(c, W / 2, H / 2, 110, 380, ['rgba(24,14,6,0)', `rgba(24,14,6,${g[3]})`]));
  }
  c.restore();
  plateMark(c, ...plate.caption);
  return canvas;
}
