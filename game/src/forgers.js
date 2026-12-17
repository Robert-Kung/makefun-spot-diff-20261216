// Forgers, wings and the 24 folios; each culprit leaves strictly more tells than any rival.

export const FORGERS = [
  {
    id: 'clockwright', name: 'M. Vane — The Clockwright', monogram: 'MV', short: 'M. Vane',
    accent: '#c99a42', specialty: 'Dials, gears and every moving part', habit: 'alters dials & counts',
  },
  {
    id: 'reflectionist', name: 'V. Moretti — The Reflectionist', monogram: 'VM', short: 'V. Moretti',
    accent: '#3f7fc4', specialty: 'Light, flame, glass and shadow', habit: 'twists lights & mirrors',
  },
  {
    id: 'botanist', name: 'L. Ashworth — The Botanist', monogram: 'LA', short: 'L. Ashworth',
    accent: '#4f8a4a', specialty: 'Flora, birds and small living things', habit: 'plants & trims flora',
  },
  {
    id: 'calligrapher', name: 'K. Sato — The Calligrapher', monogram: 'KS', short: 'K. Sato',
    accent: '#c4372b', specialty: 'Seals, numerals, ledgers and carved emblems', habit: 'swaps crests & marks',
  },
];

/** Wings, easiest first; `glaze` is [colour, alpha, blend, edge shadow]. */
export const WINGS = [
  { id: 'grand-gallery', name: 'Wing I · Grand Gallery', light: 'Dawn Light', folios: 6, diffs: 8, time: 180, seals: 5, glaze: ['#ffdcae', 0.1, 'soft-light', 0] },
  { id: 'candlelight-vault', name: 'Wing II · Candlelight Vault', light: 'Warm Amber Chiaroscuro', folios: 6, diffs: 9, time: 150, seals: 4, glaze: ['#d08a3a', 0.16, 'multiply', 0.3] },
  { id: 'restoration-annex', name: 'Wing III · Restoration Annex', light: 'Nocturne Indigo', folios: 6, diffs: 10, time: 120, seals: 4, glaze: ['#34407e', 0.3, 'multiply', 0.26] },
  { id: 'blind-audit', name: "Wing IV · Master's Blind Audit", light: 'Archival Sepia', folios: 6, diffs: 12, time: 105, seals: 3, glaze: ['#7a5a32', 0.42, 'color', 0.16] },
];

const ORDER = FORGERS.map((f) => f.id);
const NUMERALS = ['I', 'II', 'III', 'IV'];

/** A stable 32-bit hash, so folio curation needs no random stream. */
function hash(...parts) {
  let h = 0x811c9dc5;
  for (const ch of parts.join('|')) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
}

/** The first forger in rotation who can out-tell every rival in `n` diffs. */
function chooseCulprit(diffs, n, start) {
  const count = (id) => diffs.filter((d) => d.forger === id).length;
  for (let k = 0; k < ORDER.length; k++) {
    const id = ORDER[(start + k) % ORDER.length], m = count(id);
    const room = ORDER.reduce((sum, o) => sum + (o === id ? 0 : Math.min(count(o), m - 1)), 0);
    if (m > 0 && m <= n && m + room >= n) return id;
  }
  return null;
}

/** The 24 folios: all the culprit's tells, rivals held below them. */
export function buildFolioCatalog(plates) {
  const folios = [];
  WINGS.forEach((wing, w) => {
    plates.forEach((plate, p) => {
      const n = Math.min(wing.diffs, plate.diffs.length);
      const culprit = chooseCulprit(plate.diffs, n, w + p);
      const rank = (d) => hash(wing.id, p, d.id);
      const mine = plate.diffs.filter((d) => d.forger === culprit);
      const cap = mine.length - 1, held = {};
      const picked = [...mine];
      for (const d of plate.diffs.filter((q) => q.forger !== culprit).sort((a, b) => rank(a) - rank(b))) {
        if (picked.length >= n) break;
        if ((held[d.forger] || 0) < cap) { held[d.forger] = (held[d.forger] || 0) + 1; picked.push(d); }
      }
      folios.push({
        id: `${NUMERALS[w]}-${p + 1}`,
        title: `Folio ${NUMERALS[w]}·${p + 1} — ${plate.caption[0]}`,
        wing: w, plate: p, culprit,
        diffs: picked.sort((a, b) => rank(a) - rank(b)),
        time: wing.time, seals: wing.seals, glaze: wing.glaze,
      });
    });
  });
  return folios;
}

/** Each forger's tells among the found diffs, strongest suspect first. */
export function analyzeSuspectTells(foundDiffs) {
  const found = [...foundDiffs];
  return FORGERS.map((f) => {
    const tells = found.filter((d) => d.forger === f.id);
    return {
      id: f.id, name: f.name, monogram: f.monogram, accent: f.accent,
      score: tells.length,
      confidence: found.length ? Math.round((100 * tells.length) / found.length) : 0,
      tells: tells.map((d) => d.id),
    };
  }).sort((a, b) => b.score - a.score || ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
}

/** The accused forger and whether they are the true culprit. */
export function unmaskMasterForger(gameCase, accusedId) {
  const forger = FORGERS.find((f) => f.id === accusedId);
  return forger ? { forger, correct: accusedId === gameCase.culprit } : null;
}
