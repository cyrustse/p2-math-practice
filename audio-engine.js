// Web Audio 互動音效引擎 + 廣東話語音朗讀（小二數學樂園）

let audioCtx = null;
let sfxEnabled = true;

function getCtx() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) audioCtx = new AudioContextClass();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function setSfxEnabled(enabled) {
  sfxEnabled = Boolean(enabled);
}

export function isSfxEnabled() {
  return sfxEnabled;
}

function playTone(freq, duration = 0.2, type = 'triangle', peakGain = 0.24, delay = 0) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.04);
}

export function playSfx(type) {
  if (!sfxEnabled) return;
  const ctx = getCtx();
  if (!ctx) return;

  if (type === 'correct') {
    playTone(523.25, 0.14, 'triangle', 0.26, 0);      // C5
    playTone(659.25, 0.14, 'triangle', 0.26, 0.08);   // E5
    playTone(783.99, 0.24, 'triangle', 0.28, 0.16);   // G5
  } else if (type === 'wrong') {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.linearRampToValueAtTime(145, now + 0.22);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
  } else if (type === 'win') {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, idx) => {
      playTone(f, 0.3, 'triangle', 0.26, idx * 0.11);
    });
  } else if (type === 'pop') {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.exponentialRampToValueAtTime(720, now + 0.08);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  } else if (type === 'coin') {
    playTone(987.77, 0.08, 'sine', 0.2, 0);
    playTone(1318.5, 0.16, 'sine', 0.22, 0.06);
  } else if (type === 'click') {
    playTone(640, 0.05, 'sine', 0.12, 0);
  }
}

export function speakCantonese(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const clean = String(text)
    .replace(/[🌟🧱➕✖️🪙🧭🗺️📝🧮🏅📕🔥⭐🎉💡🎯📦✅📅🔄✨🕐📏✏️🍎🍌🍊🍓🍇🚌🚇🚐🚶🔷📐📊💵]/g, '')
    .replace(/cm/g, '厘米')
    .replace(/\bm\b/g, '米')
    .replace(/×/g, ' 乘 ')
    .replace(/÷/g, ' 除以 ')
    .replace(/\+/g, ' 加 ')
    .replace(/−|-/g, ' 減 ')
    .replace(/=/g, ' 等於 ')
    .replace(/…/g, ' 餘 ');
  const utter = new SpeechSynthesisUtterance(clean);
  utter.lang = 'zh-HK';
  utter.rate = 0.9;
  window.speechSynthesis.speak(utter);
}
