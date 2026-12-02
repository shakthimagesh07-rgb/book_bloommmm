// Gentle, parent-friendly Web Audio API chimes for BookBloom

let sharedAudioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function playTone(freq, startOffset, duration, type = 'sine', peakGain = 0.08) {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Ignore audio errors if blocked by browser autoplay policy
  }
}

export function playPop(muted = false) {
  if (muted) return;
  playTone(587.33, 0, 0.11, 'sine', 0.07); // D5
  playTone(880.0, 0.04, 0.12, 'triangle', 0.05); // A5
}

export function playPageTurn(muted = false) {
  if (muted) return;
  playTone(523.25, 0, 0.14, 'triangle', 0.06); // C5
  playTone(659.25, 0.07, 0.18, 'sine', 0.06); // E5
}

export function playColorFill(muted = false) {
  if (muted) return;
  playTone(659.25, 0, 0.12, 'sine', 0.07); // E5
  playTone(987.77, 0.05, 0.15, 'sine', 0.05); // B5
}

export function playSuccess(muted = false) {
  if (muted) return;
  const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
  notes.forEach((freq, idx) => {
    playTone(freq, idx * 0.08, 0.28, 'triangle', 0.08);
  });
}

export function playGentleTryAgain(muted = false) {
  if (muted) return;
  playTone(392.0, 0, 0.15, 'sine', 0.05); // G4
  playTone(349.23, 0.1, 0.2, 'sine', 0.045); // F4
}

export function playDoorChime(muted = false) {
  if (muted) return;
  const chord = [440, 554.37, 659.25, 880, 1108.73]; // A major sparkle
  chord.forEach((freq, idx) => {
    playTone(freq, idx * 0.075, 0.45, 'sine', 0.065);
  });
}
