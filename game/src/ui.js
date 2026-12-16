// The paper around the plates: the top HUD, the archival footer, the evidence toast, the
// 4-Wing Atlas and the Forgery Warrant. Reads a plain view object; owns no game state.
import { WINGS, ROMAN, formatFolioNumber } from './cases.js';

const byId = (id) => document.getElementById(id);
const pad2 = (n) => String(n).padStart(2, '0');
const wingTitle = (wing) => WINGS[wing].name.split('· ')[1];

export function formatClock(seconds) {
  return `${pad2(Math.floor(seconds / 60))}:${pad2(seconds % 60)}`;
}

/** Refresh the header, footer and placard from the engine's current view. */
export function renderDossierHud(view) {
  const { gameCase, remaining, total, seconds, maxSeconds } = view;
  byId('folioLabel').textContent = `WING ${ROMAN[gameCase.wing]} · FOLIO ${formatFolioNumber(gameCase)} / 24`;
  byId('remainingCount').textContent = `${remaining} / ${total}`;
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
  const tension = byId('tensionFill');
  tension.style.width = `${100 * share}%`;
  tension.style.background = seconds < 25 ? '#d63628' : seconds < 60 ? '#d79a35' : '#54a879';
  byId('candleWax').style.height = `${Math.max(8, 100 * share)}%`;
  byId('folio').classList.toggle('urgent', seconds < 25 && view.active);

  byId('evidenceNote').textContent = view.note;
  byId('suspectTells').innerHTML = view.leads.map((lead, i) => (
    `<span class="suspect-tell ${i === 0 && lead.score ? 'lead' : ''}" style="--accent:${lead.accent}">`
    + `${lead.monogram} <b>${lead.score}</b></span>`
  )).join('');
  document.querySelectorAll('[data-spectrum]').forEach((button) => {
    button.classList.toggle('selected', button.dataset.spectrum === view.spectrum);
  });
  byId('muteBtn').textContent = view.muted ? 'SOUND OFF · M' : 'SOUND ON · M';
  byId('placard').innerHTML = `<b>WING ${ROMAN[gameCase.wing]} · ${wingTitle(gameCase.wing).toUpperCase()}</b>`
    + ` &nbsp;${gameCase.wingData.light} · ${total} forged details hide in the exhibit — find them, then name the forger.`;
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
    + `<i class="monogram">${culpritMonogram(c.culprit)}</i>`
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

function culpritMonogram(id) {
  return { clockwright: 'MV', reflectionist: 'VM', botanist: 'LA', calligrapher: 'KS' }[id];
}

/**
 * The Forgery Warrant shown when a folio closes: rating and bonuses, the suspect line-up to
 * accuse, the atlas progress strip and the clue checklist.
 */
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
    + `<b>${f.monogram}</b><span>${f.name}</span></button>`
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
