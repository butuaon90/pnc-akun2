// Ember Post — audio. One job: synthesized WebAudio cues, no audio files.
let ctx = null;

export function ensureAudio() {
  if (ctx) return ctx;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    return ctx;
  } catch { return null; }
}

function tone(freq, dur, type, gain, when) {
  if (!ctx) return;
  const t0 = ctx.currentTime + (when || 0);
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type; osc.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g); g.connect(ctx.destination);
  osc.start(t0); osc.stop(t0 + dur + 0.05);
}

export function playCue(name) {
  if (!ctx) return;
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  if (name === 'click') tone(660, 0.08, 'triangle', 0.08);
  else if (name === 'chime') { tone(880, 0.25, 'sine', 0.1); tone(1320, 0.35, 'sine', 0.08, 0.12); }
  else if (name === 'unlock') { tone(520, 0.1, 'square', 0.05); tone(780, 0.18, 'square', 0.05, 0.1); }
  else if (name === 'pour') { tone(300, 0.3, 'sine', 0.06); tone(420, 0.3, 'sine', 0.05, 0.15); }
  else if (name === 'fire') { tone(180, 0.5, 'sawtooth', 0.05); tone(240, 0.5, 'sawtooth', 0.04, 0.2); }
  else if (name === 'fanfare') { tone(523, 0.2, 'triangle', 0.1); tone(659, 0.2, 'triangle', 0.1, 0.16); tone(784, 0.4, 'triangle', 0.1, 0.32); }
}
