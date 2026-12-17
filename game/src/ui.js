// The paper around the plates: HUD, spine, cast strip, Atlas and Warrant. Owns no game state.
import { WINGS, ROMAN, formatFolioNumber } from './cases.js';
import { FORGERS } from './forgers.js';

const byId = (id) => document.getElementById(id);
const pad2 = (n) => String(n).padStart(2, '0');
const wingTitle = (wing) => WINGS[wing].name.split('· ')[1];
const pips = (on, n) => Array.from({ length: n }, (_, i) => `<i class="${i < on ? 'on' : ''}"></i>`).join('');

// 38-unit portraits: [backdrop, coat, behind the face, in front of it].
const LOOKS = {
  clockwright: ['#f6e2b4', '#6b4426', '<path d="M11 17q0-9 8-9t8 9q-2-6-8-6t-8 6z" fill="#a39a90"/>',
    '<path d="M13 22q3-3 6-1q3-2 6 1q-3 1-6 0q-3 1-6 0z" fill="#5a3a22"/>'
    + '<circle cx="22" cy="17" r="2.8" fill="#fff8" stroke="#c99a42" stroke-width="1.2"/><path d="M24.6 18.6l2 6" stroke="#c99a42" stroke-width=".6"/>'
    + '<circle cx="31" cy="31" r="3.4" fill="none" stroke="#e8be5a" stroke-width="2.2" stroke-dasharray="1.3 1"/><circle cx="31" cy="31" r="1" fill="#e8be5a"/>'],
  reflectionist: ['#dde6f5', '#2f4f86', '<path d="M11 15q0 6 2 9M27 15q0 6-2 9" stroke="#3a2418" stroke-width="2.4" fill="none"/>',
    '<ellipse cx="17" cy="10.5" rx="10" ry="4" fill="#5a2a7a" transform="rotate(-10 17 10)"/><circle cx="15" cy="6.6" r="1.3" fill="#5a2a7a"/>'
    + '<path d="M12 27l7 4 7-4-2 4h-10z" fill="#fffaf0"/><path d="M29 37l5-13" stroke="#8b5a2b" stroke-width="1.4"/><path d="M33.3 24.6l1.5-5 1.3.5-1.3 5z" fill="#3f7fc4"/>'],
  botanist: ['#e3efd6', '#4f6b3a', '<circle cx="19" cy="7.6" r="3.2" fill="#a0522d"/>',
    '<path d="M10.6 18q-1-10 8.4-10t8.4 10q-2-6-8.4-6t-8.4 6z" fill="#a0522d"/>'
    + '<g fill="#fff6" stroke="#3a2a1e" stroke-width=".9"><circle cx="16" cy="17" r="2.5"/><circle cx="22" cy="17" r="2.5"/></g>'
    + '<path d="M29 35q-1-8 6-11q1 8-6 11z" fill="#6aa84f"/><path d="M29 35l5-10" stroke="#2f5a2a" stroke-width=".6"/>'],
  calligrapher: ['#f7dcd2', '#22304f', '<ellipse cx="19" cy="7" rx="2.3" ry="3.2" fill="#1d1a1a"/>',
    '<path d="M11 16q0-8 8-8t8 8q-3-4-8-4t-8 4z" fill="#1d1a1a"/><path d="M14 27l5 6 5-6" stroke="#f1e4c3" stroke-width="1.6" fill="none"/>'
    + '<rect x="27" y="26" width="8" height="8" rx="1" fill="#d63628"/><path d="M29 28h4v4h-4zM31 28v4" stroke="#fff3d0" stroke-width=".7" fill="none"/>'],
};

/** A forger's inline SVG portrait. */
export function forgerPortrait(id) {
  const [backdrop, coat, behind, front] = LOOKS[id];
  return `<svg viewBox="0 0 38 38" aria-hidden="true"><circle cx="19" cy="19" r="18" fill="${backdrop}"/>${behind}`
    + `<path d="M4 38q1-11 15-11t15 11z" fill="${coat}"/><circle cx="19" cy="17" r="8" fill="#f1c9a0"/>`
    + '<circle cx="16" cy="17" r="1" fill="#2a221d"/><circle cx="22" cy="17" r="1" fill="#2a221d"/>'
    + `<path d="M17 21.6q2 1 4 0" stroke="#8a4a3a" stroke-width=".7" fill="none"/>${front}</svg>`;
}

export function formatClock(seconds) {
  return `${pad2(Math.floor(seconds / 60))}:${pad2(seconds % 60)}`;
}

/** Refresh the paper UI from the engine's view. */
export function renderDossierHud(view) {
  const { gameCase, remaining, total, seconds, maxSeconds } = view;
  byId('folioLabel').textContent = `WING ${ROMAN[gameCase.wing]} · FOLIO ${formatFolioNumber(gameCase)} / 24`;
  byId('remainingCount').textContent = remaining;
  byId('remainingPips').innerHTML = pips(total - remaining, total);
  byId('streakCount').textContent = `×${view.streak}`;
  byId('waxSeals').innerHTML = Array.from({ length: view.maxSeals }, (_, i) => (
    i < view.seals ? '<span class="seal">◆</span>' : '<span class="seal spent">◇</span>'
  )).join('');

  const modeButton = byId('modeBtn');
  modeButton.textContent = view.mode;
  modeButton.classList.toggle('forensic', view.mode === 'FORENSIC');

  byId('sonarCharges').textContent = view.sonarCharges;
  byId('blinkCharges').textContent = view.blinks;
  byId('loupeBtn').classList.toggle('off', !view.loupeOn);

  const share = Math.max(0, seconds / maxSeconds);
  byId('clockTime').textContent = formatClock(seconds);
  byId('candleWax').style.height = `${Math.max(6, 100 * share)}%`;
  document.querySelectorAll('.candle .pin').forEach((pin, i) => pin.classList.toggle('spent', share < (3 - i) / 4));
  byId('folio').classList.toggle('urgent', seconds < 25 && view.active);

  byId('evidenceNote').textContent = view.note;
  const lead = view.leads[0].score ? view.leads[0].id : null;
  byId('suspectTells').innerHTML = FORGERS.map((f) => {
    const score = view.leads.find((l) => l.id === f.id).score;
    return `<div class="forger-card ${f.id === lead ? 'lead' : ''}" style="--accent:${f.accent}" title="${f.name}: ${f.specialty}">`
      + `${forgerPortrait(f.id)}<p><b>${f.short}</b><small>${f.habit.replace('&', '&amp;')}</small>`
      + `<span class="pips">${pips(score, Math.max(4, score))}</span></p></div>`;
  }).join('');
  document.querySelectorAll('[data-spectrum]').forEach((button) => {
    button.classList.toggle('selected', button.dataset.spectrum === view.spectrum);
  });
  byId('muteBtn').textContent = view.muted ? 'SOUND OFF · M' : 'SOUND ON · M';
  byId('placard').innerHTML = `<b>WING ${ROMAN[gameCase.wing]} · ${wingTitle(gameCase.wing).toUpperCase()}</b>`
    + ` &nbsp;${gameCase.wingData.light} · ${total} forged details hide in the exhibit — click or <b>SPACE</b> to stamp, then name the forger.`;
}

let toastTimer = 0;

export function showEvidenceToast(text) {
  const toast = byId('evidenceToast');
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

export function flashBlinkBanner(on) {
  byId('blinkBanner').classList.toggle('show', on);
}

function starRow(count) {
  return '★'.repeat(count) + '☆'.repeat(3 - count);
}

/** The 4-Wing Atlas: wing tabs over 24 folio cards with ratings; picking a card opens it. */
export function renderFourWingAtlas({ cases, completed, stars, current, onSelect }) {
  const modal = byId('atlasModal');
  const grid = byId('folioGrid');
  const tabs = byId('wingTabs');
  const totalStars = [...stars.values()].reduce((a, b) => a + b, 0);
  byId('atlasScore').textContent = `${completed.size} / 24 FOLIOS CLOSED · ${totalStars} / 72 ★`;

  tabs.innerHTML = WINGS.map((wing, i) => `<button data-wing="${i}">${ROMAN[i]} · ${wingTitle(i)}</button>`).join('');
  grid.innerHTML = cases.map((c) => (
    `<button class="folio-card ${completed.has(c.index) ? 'done' : ''} ${c.index === current ? 'current' : ''}"`
    + ` data-case="${c.index}" data-wing="${c.wing}">`
    + `<b>FOLIO ${formatFolioNumber(c)} · ${c.name}</b>`
    + `<small>WING ${ROMAN[c.wing]} · ${c.caption[1]} · ${c.diffs.length} clues</small>`
    + `<i class="monogram">${FORGERS.find((f) => f.id === c.culprit).monogram}</i>`
    + `<span class="rating">${starRow(stars.get(c.index) || 0)}</span></button>`
  )).join('');

  const showWing = (wing) => {
    grid.querySelectorAll('.folio-card').forEach((card) => { card.hidden = card.dataset.wing !== String(wing); });
    tabs.querySelectorAll('button').forEach((tab) => tab.classList.toggle('active', tab.dataset.wing === String(wing)));
  };
  tabs.querySelectorAll('button').forEach((tab) => { tab.onclick = () => showWing(tab.dataset.wing); });
  grid.querySelectorAll('.folio-card').forEach((card) => {
    card.onclick = () => {
      modal.classList.add('hidden');
      onSelect(Number(card.dataset.case));
    };
  });
  showWing(cases[current].wing);
  byId('atlasClose').onclick = () => modal.classList.add('hidden');
  modal.onclick = (event) => { if (event.target === modal) modal.classList.add('hidden'); };
  modal.classList.remove('hidden');
}

/** The Forgery Warrant: rating, suspect line-up, atlas strip and clue checklist. */
export function renderForgeryCertificate(report) {
  const { gameCase, success, found, diffs, forgers, verdict } = report;
  byId('certSeal').textContent = success ? 'FORGERY PROVED' : 'CASE GONE COLD';
  byId('certSeal').classList.toggle('cold', !success);
  byId('certTitle').textContent = success ? 'Forgery Warrant' : 'The trail has gone cold';
  byId('certCase').textContent = `FOLIO ${formatFolioNumber(gameCase)}/24 · WING ${ROMAN[gameCase.wing]} · ${gameCase.name}`;

  const stats = success
    ? [starRow(report.stars), `ACCURACY ${report.accuracy}%`, `TIME BONUS +${report.timeBonus}`]
    : [starRow(0), `FOUND ${found.size} / ${diffs.length}`, 'NO TIME BONUS'];
  if (verdict?.correct) stats.push('CULPRIT BONUS +500');
  byId('certStats').textContent = stats.join(' · ');

  byId('certVerdict').textContent = verdict
    ? `${verdict.correct ? 'UNMASKED' : 'MISIDENTIFIED'} · ${verdict.forger.name.toUpperCase()}`
    : 'WHO FORGED THIS PLATE? NAME YOUR SUSPECT';

  const lineup = byId('suspectLineup');
  lineup.innerHTML = forgers.map((f) => (
    `<button class="suspect-card ${verdict?.forger.id === f.id ? 'selected' : ''}" data-id="${f.id}"`
    + ` style="--accent:${f.accent}" title="Tells: ${f.specialty}">`
    + `${forgerPortrait(f.id)}<span>${f.name}</span></button>`
  )).join('');
  lineup.querySelectorAll('.suspect-card').forEach((card) => { card.onclick = () => report.onAccuse(card.dataset.id); });

  byId('atlasStrip').innerHTML = WINGS.map((wing, w) => {
    const seals = Array.from({ length: 6 }, (_, j) => (report.completed.has(w * 6 + j) ? '◆' : '◇')).join('');
    return `<span class="${gameCase.wing === w ? 'current' : ''}">${ROMAN[w]} · ${seals}</span>`;
  }).join('');

  const shown = diffs.length > 6 ? diffs.slice(0, 5) : diffs;
  const more = diffs.length - shown.length;
  byId('clueChecklist').innerHTML = shown.map((d) => `<li>${found.has(d.id) ? '☑' : '☐'} ${d.note}</li>`).join('')
    + (more ? `<li class="more">… +${more} more ${success ? 'verified ' : ''}clues</li>` : '');

  byId('nextFolioBtn').onclick = report.onNext;
  byId('certModal').classList.remove('hidden');
}

export function hideForgeryCertificate() {
  byId('certModal').classList.add('hidden');
}
