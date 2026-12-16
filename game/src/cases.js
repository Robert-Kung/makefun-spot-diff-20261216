// The case book: the 24 folios hung across four wings, the three inspection modes, and the
// deterministic Daily Seed subset. Pure data — no DOM, no randomness.
import { PLATES } from './plates/index.js';
import { WINGS, buildFolioCatalog } from './forgers.js';

export { WINGS };

const PLATE_NAMES = [
  'Venetian Canal Belltower',
  'Royal Observatory',
  'Antique Clockmaker Workshop',
  'Ukiyo-e Mountain Teahouse',
  'Victorian Botanical Conservatory',
  'Deep-Sea Diving-Bell Museum',
];

export const ROMAN = ['I', 'II', 'III', 'IV'];

/** time: seconds on the clock (CURATOR uses each wing's own); seals: misses allowed; radius: hit leniency. */
export const MODES = {
  CURATOR: { time: 180, seals: 5, radius: 1.15 },
  FORENSIC: { time: 90, seals: 3, radius: 0.88 },
  DAILY: { time: 150, seals: 4, radius: 1 },
};

export const CASES = buildFolioCatalog(PLATES).map((folio, index) => ({
  index,
  folio: index + 1,
  wing: folio.wing,
  wingData: WINGS[folio.wing],
  culprit: folio.culprit,
  plateIndex: folio.plate,
  name: PLATE_NAMES[folio.plate],
  caption: PLATES[folio.plate].caption,
  diffs: folio.diffs,
  time: folio.time,
  seals: folio.seals,
}));

/** Seven diffs picked by a seeded shuffle, the same for every player on the same day. */
export function selectDailySeedSubset(gameCase, seed = 20261216) {
  let x = (seed ^ ((gameCase.index + 1) * 0x9e3779b9)) >>> 0;
  const pool = [...gameCase.diffs];
  for (let i = pool.length - 1; i > 0; i--) {
    x = (x * 1664525 + 1013904223) >>> 0;
    const j = x % (i + 1);
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.min(7, pool.length));
}

/** The diffs in play for a folio under a mode. */
export function activeDifferences(gameCase, mode) {
  return mode === 'DAILY' ? selectDailySeedSubset(gameCase) : gameCase.diffs;
}

/** Clock and seal allowance for a folio under a mode. */
export function modeAllowance(gameCase, mode) {
  if (mode === 'CURATOR') return { time: gameCase.time, seals: gameCase.seals };
  return { time: MODES[mode].time, seals: MODES[mode].seals };
}

export function formatFolioNumber(gameCase) {
  return String(gameCase.folio).padStart(2, '0');
}
