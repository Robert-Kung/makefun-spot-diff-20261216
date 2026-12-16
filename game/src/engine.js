// The inspection engine: one folio at a time — load the plates, test every click against the
// forged details, run the clock, the sonar, the blink comparator and the loupe, and close the
// case with a Forgery Warrant. Drawing lives in stamp.js / loupe.js, the paper UI in ui.js.
import { CASES, MODES, activeDifferences, modeAllowance } from './cases.js';
import { FORGERS, analyzeSuspectTells, unmaskMasterForger } from './forgers.js';
import { printPlate, PLATE_W, PLATE_H } from './plates/index.js';
import { drawVermilionStamp, drawMissStrike, drawQuadrantSonar } from './stamp.js';
import { drawSyncedBrassLoupe, drawBlinkComparator } from './loupe.js';
import {
  playStampChime, playSonarPing, playWatchTick, playMissThud, playCaseSolvedFanfare, setSoundMuted,
} from './audio.js';
import {
  renderDossierHud, showEvidenceToast, flashBlinkBanner, renderFourWingAtlas,
  renderForgeryCertificate, hideForgeryCertificate,
} from './ui.js';
import { SHOWCASE_SHOTS, readShowcaseShot, applyShowcaseShot } from './shots.js';

const SCALE = 2;
const STREAK_MAX = 4;
const URGENT_SECONDS = 25;
const SONAR_MS = 1500;
const BLINK_MS = 900;
const STAMP_MS = 260;
const MISS_MS = 650;
const MODE_ORDER = Object.keys(MODES);
const FIRST_NOTE = 'The forgery awaits discovery.';

const state = {
  shot: null,
  mode: 'CURATOR',
  caseIndex: 0,
  found: new Set(),
  stampedAt: new Map(),
  misses: 0,
  seals: 5,
  streak: 1,
  seconds: 180,
  active: true,
  loupeOn: true,
  spectrum: 'DAY',
  sonar: null,
  sonarCharges: 2,
  blinks: 2,
  blinkStartedAt: -Infinity,
  missStrike: null,
  reticle: { x: 300, y: 200 },
  note: FIRST_NOTE,
  completed: new Set(),
  stars: new Map(),
  verdict: null,
  muted: false,
};

const view = {};
let animationPending = false;

const currentCase = () => CASES[state.caseIndex];
const differencesInPlay = () => activeDifferences(currentCase(), state.mode);

export function startDossierGame() {
  for (const [key, id] of [['archive', 'archiveCanvas'], ['exhibit', 'exhibitCanvas'],
    ['archiveInk', 'archiveOverlay'], ['exhibitInk', 'exhibitOverlay']]) {
    view[key] = document.getElementById(id).getContext('2d');
  }
  state.shot = readShowcaseShot();
  if (state.shot) {
    state.caseIndex = SHOWCASE_SHOTS[state.shot].folio;
    state.mode = SHOWCASE_SHOTS[state.shot].mode;
  }
  bindPointerInspection();
  bindKeyboardShortcuts();
  bindToolButtons();
  setInterval(tickInspectionClock, 1000);
  loadFolioCase(state.caseIndex);
}

/** Print both plates for a folio and reset the hunt. */
export function loadFolioCase(index) {
  state.caseIndex = index;
  const gameCase = currentCase();
  const allowance = modeAllowance(gameCase, state.mode);
  Object.assign(state, {
    found: new Set(), stampedAt: new Map(), misses: 0, streak: 1, active: true, verdict: null,
    seconds: allowance.time, seals: allowance.seals, sonar: null, sonarCharges: 2, blinks: 2,
    missStrike: null, note: FIRST_NOTE,
  });
  const forged = new Set(differencesInPlay().map((d) => d.id));
  paintPlate(view.archive, printPlate(gameCase.plateIndex, new Set(), SCALE, gameCase.wingData));
  paintPlate(view.exhibit, printPlate(gameCase.plateIndex, forged, SCALE, gameCase.wingData));
  for (const ink of [view.archiveInk, view.exhibitInk]) {
    ink.canvas.width = PLATE_W * SCALE;
    ink.canvas.height = PLATE_H * SCALE;
  }
  hideForgeryCertificate();
  if (state.shot) {
    const shot = applyShowcaseShot(state.shot, state, gameCase);
    if (shot.found === 'all') closeFolio(true, shot.accuse);
  }
  redrawEvidenceOverlays();
  refreshHud();
}

function paintPlate(ctx, printed) {
  ctx.canvas.width = printed.width;
  ctx.canvas.height = printed.height;
  ctx.drawImage(printed, 0, 0);
}

/** Test a click (plate coordinates) against every unfound forged detail. */
export function inspectCoordinate(x, y) {
  if (!state.active) return;
  const leniency = MODES[state.mode].radius;
  const diff = differencesInPlay().find((d) => !state.found.has(d.id) && Math.hypot(x - d.x, y - d.y) <= d.r * leniency);
  if (diff) {
    state.found.add(diff.id);
    state.stampedAt.set(diff.id, performance.now());
    if (state.streak === STREAK_MAX - 1) state.sonarCharges++;
    state.streak = Math.min(STREAK_MAX, state.streak + 1);
    state.note = `#${state.found.size} — ${diff.note}`;
    showEvidenceToast(state.note);
    playStampChime(state.streak);
    if (state.found.size === differencesInPlay().length) closeFolio(true);
  } else {
    state.streak = 1;
    state.seals--;
    state.misses++;
    state.missStrike = { x: x * SCALE, y: y * SCALE, at: performance.now() };
    playMissThud();
    if (state.seals <= 0) closeFolio(false);
  }
  requestOverlayAnimation();
  refreshHud();
}

/** Sonar: light the quadrant that still hides an unfound detail. Costs one charge. */
export function triggerQuadrantSonar() {
  const target = differencesInPlay().find((d) => !state.found.has(d.id));
  if (!target || !state.active || state.sonarCharges <= 0) return;
  state.sonarCharges--;
  const quadrant = (target.x > PLATE_W / 2 ? 1 : 0) + (target.y > PLATE_H / 2 ? 2 : 0);
  state.sonar = { quadrant, startedAt: performance.now(), until: performance.now() + SONAR_MS };
  playSonarPing();
  requestOverlayAnimation();
  refreshHud();
}

/** Blink: flicker the ARCHIVE over the EXHIBIT for a moment. Two per folio. */
export function triggerBlinkComparator() {
  if (!state.blinks || !state.active) return;
  state.blinks--;
  state.blinkStartedAt = performance.now();
  requestOverlayAnimation();
  refreshHud();
}

export function setLightSpectrum(spectrum) {
  state.spectrum = spectrum;
  redrawEvidenceOverlays();
  refreshHud();
}

export function toggleBrassLoupe() {
  state.loupeOn = !state.loupeOn;
  redrawEvidenceOverlays();
  refreshHud();
}

export function cycleInspectionMode() {
  state.mode = MODE_ORDER[(MODE_ORDER.indexOf(state.mode) + 1) % MODE_ORDER.length];
  restartFolio();
}

function restartFolio() {
  state.shot = null;
  loadFolioCase(state.caseIndex);
}

function toggleSound() {
  state.muted = !state.muted;
  setSoundMuted(state.muted);
  refreshHud();
}

/** Name a forger on the warrant; the verdict and culprit bonus update in place. */
export function accuseSuspect(forgerId) {
  state.verdict = unmaskMasterForger(currentCase(), forgerId);
  showWarrant(state.found.size === differencesInPlay().length);
}

function closeFolio(success, accusedId = null) {
  state.active = false;
  if (success) {
    const share = state.seconds / modeAllowance(currentCase(), state.mode).time;
    state.completed.add(state.caseIndex);
    state.stars.set(state.caseIndex, share >= 0.5 ? 3 : share >= 0.2 ? 2 : 1);
    playCaseSolvedFanfare();
  }
  if (accusedId) state.verdict = unmaskMasterForger(currentCase(), accusedId);
  showWarrant(success);
}

function showWarrant(success) {
  const found = state.found.size;
  renderForgeryCertificate({
    gameCase: currentCase(),
    success,
    found: state.found,
    diffs: differencesInPlay(),
    forgers: FORGERS,
    verdict: state.verdict,
    stars: state.stars.get(state.caseIndex) || 0,
    accuracy: Math.round((100 * found) / Math.max(1, found + state.misses)),
    timeBonus: state.seconds * 25,
    completed: state.completed,
    onAccuse: accuseSuspect,
    onNext: () => {
      state.shot = null;
      loadFolioCase((state.caseIndex + 1) % CASES.length);
    },
  });
}

function tickInspectionClock() {
  const atlasOpen = !document.getElementById('atlasModal').classList.contains('hidden');
  if (!state.active || state.shot || atlasOpen) return;
  state.seconds = Math.max(0, state.seconds - 1);
  if (state.seconds > 0 && state.seconds < URGENT_SECONDS) playWatchTick();
  refreshHud();
  if (state.seconds === 0) closeFolio(false);
}

function refreshHud() {
  const gameCase = currentCase();
  const allowance = modeAllowance(gameCase, state.mode);
  const diffs = differencesInPlay();
  const foundDiffs = diffs.filter((d) => state.found.has(d.id));
  renderDossierHud({
    gameCase,
    mode: state.mode,
    remaining: diffs.length - foundDiffs.length,
    total: diffs.length,
    streak: state.streak,
    seals: state.seals,
    maxSeals: allowance.seals,
    seconds: state.seconds,
    maxSeconds: allowance.time,
    active: state.active,
    note: state.note,
    muted: state.muted,
    leads: analyzeSuspectTells(foundDiffs),
    spectrum: state.spectrum,
    blinks: state.blinks,
    sonarCharges: state.sonarCharges,
    loupeOn: state.loupeOn,
  });
}

/** Repaint both ink overlays: blink, stamps, miss strike, sonar, then the loupe on top. */
function redrawEvidenceOverlays(now = performance.now()) {
  const { archiveInk, exhibitInk } = view;
  const diffs = differencesInPlay();
  const width = PLATE_W * SCALE;
  const height = PLATE_H * SCALE;
  for (const ink of [archiveInk, exhibitInk]) ink.clearRect(0, 0, width, height);

  const blinking = now - state.blinkStartedAt < BLINK_MS;
  flashBlinkBanner(blinking);
  if (blinking) drawBlinkComparator(exhibitInk, view.archive.canvas, now - state.blinkStartedAt);

  for (const ink of [archiveInk, exhibitInk]) {
    let number = 1;
    for (const d of diffs) {
      if (!state.found.has(d.id)) continue;
      const pop = Math.min(1, (now - (state.stampedAt.get(d.id) ?? -Infinity)) / STAMP_MS);
      drawVermilionStamp(ink, d, number++, SCALE, pop);
    }
    if (state.missStrike) {
      drawMissStrike(ink, state.missStrike.x, state.missStrike.y, (now - state.missStrike.at) / MISS_MS);
    }
    if (state.sonar && now < state.sonar.until) {
      const phase = state.sonar.frozenPhase ?? (now - state.sonar.startedAt) / SONAR_MS;
      drawQuadrantSonar(ink, width, height, state.sonar.quadrant, phase);
    }
  }

  if (state.loupeOn && state.active) {
    const x = state.reticle.x * SCALE;
    const y = state.reticle.y * SCALE;
    const glowing = diffs
      .filter((d) => d.spectrum === 'uv' && !state.found.has(d.id))
      .map((d) => ({ x: d.x * SCALE, y: d.y * SCALE, r: d.r * SCALE }));
    drawSyncedBrassLoupe(archiveInk, view.archive.canvas, x, y, state.spectrum);
    drawSyncedBrassLoupe(exhibitInk, view.exhibit.canvas, x, y, state.spectrum, glowing);
  }
}

function overlaysAreAnimating(now) {
  const stampLanding = [...state.stampedAt.values()].some((t) => now - t < STAMP_MS);
  const sonarLive = state.sonar && now < state.sonar.until && state.sonar.frozenPhase === undefined;
  const missFading = state.missStrike && now - state.missStrike.at < MISS_MS;
  return stampLanding || sonarLive || missFading || now - state.blinkStartedAt < BLINK_MS;
}

function requestOverlayAnimation() {
  if (animationPending) return;
  animationPending = true;
  const frame = (now) => {
    redrawEvidenceOverlays(now);
    if (overlaysAreAnimating(now)) requestAnimationFrame(frame);
    else {
      animationPending = false;
      redrawEvidenceOverlays();
    }
  };
  requestAnimationFrame(frame);
}

function bindPointerInspection() {
  for (const canvas of [view.archive.canvas, view.exhibit.canvas]) {
    const toPlate = (event) => {
      const box = canvas.getBoundingClientRect();
      state.reticle = {
        x: ((event.clientX - box.left) / box.width) * PLATE_W,
        y: ((event.clientY - box.top) / box.height) * PLATE_H,
      };
    };
    canvas.onmousemove = (event) => {
      toPlate(event);
      if (!animationPending) redrawEvidenceOverlays();
    };
    canvas.onclick = (event) => {
      toPlate(event);
      inspectCoordinate(state.reticle.x, state.reticle.y);
    };
  }
}

function moveReticle(dx, dy) {
  state.reticle.x = Math.max(0, Math.min(PLATE_W, state.reticle.x + dx));
  state.reticle.y = Math.max(0, Math.min(PLATE_H, state.reticle.y + dy));
  redrawEvidenceOverlays();
}

const RETICLE_STEPS = {
  w: [0, -10], arrowup: [0, -10], s: [0, 10], arrowdown: [0, 10],
  a: [-10, 0], arrowleft: [-10, 0], d: [10, 0], arrowright: [10, 0],
};

function bindKeyboardShortcuts() {
  window.onkeydown = (event) => {
    const key = event.key.toLowerCase();
    if (key === ' ' || key.startsWith('arrow')) event.preventDefault();
    if (RETICLE_STEPS[key]) moveReticle(...RETICLE_STEPS[key]);
    else if (key === 'h') triggerQuadrantSonar();
    else if (key === 'b') triggerBlinkComparator();
    else if (key === 'l') toggleBrassLoupe();
    else if (['1', '2', '3'].includes(key)) setLightSpectrum(['DAY', 'UV', 'RAKE'][Number(key) - 1]);
    else if (key === 'm') toggleSound();
    else if (key === 'r') restartFolio();
    else if (key === ' ' || key === 'enter') inspectCoordinate(state.reticle.x, state.reticle.y);
  };
}

function openAtlas() {
  renderFourWingAtlas({
    cases: CASES,
    completed: state.completed,
    stars: state.stars,
    current: state.caseIndex,
    onSelect: (index) => {
      state.shot = null;
      loadFolioCase(index);
    },
  });
}

function bindToolButtons() {
  const on = (id, handler) => { document.getElementById(id).onclick = handler; };
  on('atlasBtn', openAtlas);
  on('atlasTitleBtn', openAtlas);
  on('modeBtn', cycleInspectionMode);
  on('sonarBtn', triggerQuadrantSonar);
  on('blinkBtn', triggerBlinkComparator);
  on('loupeBtn', toggleBrassLoupe);
  on('muteBtn', toggleSound);
  on('restartBtn', restartFolio);
  document.querySelectorAll('[data-spectrum]').forEach((button) => {
    button.onclick = () => setLightSpectrum(button.dataset.spectrum);
  });
}
