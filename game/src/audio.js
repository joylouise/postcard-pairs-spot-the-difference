// Postcard Pairs — tiny WebAudio synth: chimes, thuds and fanfares.
// No audio files; every sound is oscillators shaped by an envelope.
let context = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function ensureContext() {
  if (!context) {
    const Factory = window.AudioContext || window.webkitAudioContext;
    if (!Factory) return null;
    context = new Factory();
  }
  if (context.state === 'suspended') context.resume();
  return context;
}

function tone(freq, startIn, length, type = 'sine', volume = 0.16) {
  if (muted) return;
  const ctx = ensureContext();
  if (!ctx) return;
  const at = ctx.currentTime + startIn;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, at);
  gain.gain.setValueAtTime(0, at);
  gain.gain.linearRampToValueAtTime(volume, at + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(at);
  osc.stop(at + length + 0.05);
}

// A bright two-note chime; pitch climbs with the combo streak.
export function playFind(combo = 0) {
  const base = 660 * Math.pow(2, Math.min(combo, 6) / 12);
  tone(base, 0, 0.22, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.3, 'sine', 0.16);
  tone(base * 2, 0.14, 0.34, 'triangle', 0.1);
}

export function playMiss() {
  tone(180, 0, 0.18, 'triangle', 0.12);
  tone(140, 0.05, 0.22, 'triangle', 0.1);
}

export function playHint() {
  tone(880, 0, 0.16, 'sine', 0.1);
  tone(1174, 0.1, 0.2, 'sine', 0.09);
  tone(880, 0.24, 0.16, 'sine', 0.08);
}

export function playClick() {
  tone(520, 0, 0.07, 'triangle', 0.07);
}

export function playWin() {
  const notes = [523, 659, 784, 1046, 784, 1046];
  notes.forEach((freq, i) => tone(freq, i * 0.12, 0.4, 'triangle', 0.15));
  tone(1318, 0.72, 0.7, 'sine', 0.14);
}

export function playCampaign() {
  const notes = [523, 587, 659, 784, 880, 1046, 1174, 1318];
  notes.forEach((freq, i) => tone(freq, i * 0.13, 0.45, 'triangle', 0.15));
  tone(1568, 1.05, 0.9, 'sine', 0.13);
}
