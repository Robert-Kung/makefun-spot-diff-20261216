// Synthesised Web Audio cues (no files), silent until the player first interacts with the page.
let audioContext = null;
let muted = false;

export function setSoundMuted(value) {
  muted = value;
}

function playTone(frequency, { endRatio = 1.5, peak = 0.12, length = 0.32, type = 'sine', delay = 0 } = {}) {
  if (muted || (!audioContext && !navigator.userActivation?.hasBeenActive)) return;
  try {
    audioContext ??= new (window.AudioContext || window.webkitAudioContext)();
    if (audioContext.state === 'suspended') audioContext.resume();
    const start = audioContext.currentTime + delay;
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.type = type;
    osc.connect(gain);
    gain.connect(audioContext.destination);
    osc.frequency.setValueAtTime(frequency, start);
    osc.frequency.exponentialRampToValueAtTime(frequency * endRatio, start + length * 0.55);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    osc.start(start);
    osc.stop(start + length + 0.02);
  } catch {
    // Audio is a garnish: a browser that refuses it still plays the game.
  }
}

/** A bright two-note chime that climbs with the Eagle-Eye streak. */
export function playStampChime(streak = 1) {
  const base = 330 * 2 ** ((streak - 1) / 6);
  playTone(base, { endRatio: 1.02, peak: 0.1, length: 0.22, type: 'triangle' });
  playTone(base * 1.5, { endRatio: 1.01, peak: 0.08, length: 0.3, type: 'triangle', delay: 0.07 });
}

export function playSonarPing() {
  playTone(880, { endRatio: 0.7, peak: 0.09, length: 0.6 });
}

export function playWatchTick() {
  playTone(1900, { endRatio: 0.8, peak: 0.03, length: 0.04, type: 'square' });
}

export function playMissThud() {
  playTone(115, { endRatio: 0.55, peak: 0.1 });
}

export function playCaseSolvedFanfare() {
  [523, 659, 784, 1047].forEach((note, i) => {
    playTone(note, { endRatio: 1, peak: 0.09, length: 0.34, type: 'triangle', delay: i * 0.11 });
  });
}
