// Deterministic showcase states for the four screenshots (?shot=cover|orrery|ukiyoe|cert):
// folio, mode, diffs already found, clock and loupe target — the same frame on every machine.
export const SHOWCASE_SHOTS = {
  cover: {
    folio: 0, mode: 'CURATOR', found: ['bell', 'chimney', 'window'],
    seconds: 88, streak: 3, spectrum: 'DAY', loupeOver: 'pennant',
  },
  orrery: {
    folio: 7, mode: 'CURATOR', found: ['bob', 'tooth', 'owl', 'moonlet'],
    seconds: 18, streak: 4, spectrum: 'RAKE', loupeOver: 'needle', sonarQuadrant: 3,
  },
  ukiyoe: {
    folio: 15, mode: 'FORENSIC', found: ['cups', 'spout', 'post'],
    seconds: 52, streak: 3, spectrum: 'UV', loupeOver: 'sun',
  },
  cert: {
    folio: 22, mode: 'CURATOR', found: 'all',
    seconds: 68, streak: 4, spectrum: 'DAY', accuse: 'botanist', closedBefore: 22,
  },
};

export function readShowcaseShot(search = location.search) {
  const name = new URLSearchParams(search).get('shot');
  return SHOWCASE_SHOTS[name] ? name : null;
}

/** Stage a showcase on a freshly loaded folio by writing straight into the engine's state. */
export function applyShowcaseShot(name, state, gameCase) {
  const shot = SHOWCASE_SHOTS[name];
  const ids = shot.found === 'all' ? gameCase.diffs.map((d) => d.id) : shot.found;
  const byId = (id) => gameCase.diffs.find((d) => d.id === id);
  state.found = new Set(ids);
  state.seconds = shot.seconds;
  state.streak = shot.streak;
  state.spectrum = shot.spectrum;
  state.note = `#${ids.length} — ${byId(ids.at(-1)).note}`;
  if (shot.loupeOver) {
    const target = byId(shot.loupeOver);
    state.reticle = { x: target.x, y: target.y };
  }
  if (shot.sonarQuadrant !== undefined) {
    state.sonar = { quadrant: shot.sonarQuadrant, startedAt: 0, until: Infinity, frozenPhase: 0.45 };
  }
  for (let i = 0; i < (shot.closedBefore ?? 0); i++) {
    state.completed.add(i);
    state.stars.set(i, i % 4 === 3 ? 2 : 3);
  }
  return shot;
}
