"use client";

/* Aurelle's sound: four short material sounds, synthesised in the browser.
   Off by default, switched on by the visitor, remembered on their device.
   No audio files, nothing plays on page load, and nothing plays unless on. */

export type SoundName = "knock" | "open" | "close" | "sent" | "tap" | "switch" | "hover" | "page";

const KEY = "sound";
const MUSIC_KEY = "music";
const listeners = new Set<() => void>();
let enabled = false;
let musicEnabled = false;
let loaded = false;
let ctx: AudioContext | null = null;

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    enabled = localStorage.getItem(KEY) === "on";
    musicEnabled = localStorage.getItem(MUSIC_KEY) === "on";
  } catch {}
}

export function subscribeSound(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}
export function getSoundOn() {
  load();
  return enabled;
}
export function setSoundOn(on: boolean) {
  load();
  enabled = on;
  try {
    localStorage.setItem(KEY, on ? "on" : "off");
  } catch {}
  listeners.forEach((l) => l());
}

function audio() {
  if (!ctx) {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  // Browsers keep audio suspended until a click or tap; sounds are only ever
  // triggered from one, so resuming here is safe.
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

// A soft pitched thump: sine with a quick downward glide and a smooth decay.
function thump(c: AudioContext, t: number, from: number, to: number, dur: number, gain: number) {
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = "sine";
  o.frequency.setValueAtTime(from, t);
  o.frequency.exponentialRampToValueAtTime(to, t + dur * 0.6);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}

// A tiny filtered noise tap: the "contact" of wood or stone.
function tap(c: AudioContext, t: number, freq: number, gain: number) {
  const len = Math.floor(c.sampleRate * 0.03);
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const s = c.createBufferSource();
  s.buffer = buf;
  const f = c.createBiquadFilter();
  f.type = "bandpass";
  f.frequency.value = freq;
  f.Q.value = 1.2;
  const g = c.createGain();
  g.gain.value = gain;
  s.connect(f).connect(g).connect(c.destination);
  s.start(t);
}

// A warm bell-like note: sine plus a quiet octave, long gentle decay.
function note(c: AudioContext, t: number, freq: number, dur: number, gain: number) {
  for (const [mult, level] of [[1, gain], [2, gain * 0.18]] as const) {
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = "sine";
    o.frequency.value = freq * mult;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(level, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(c.destination);
    o.start(t);
    o.stop(t + dur + 0.05);
  }
}

// A short band of filtered noise that drifts upward, like a hand on linen.
function sweep(c: AudioContext, t: number) {
  const len = Math.floor(c.sampleRate * 0.5);
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  const s = c.createBufferSource();
  s.buffer = buf;
  const f = c.createBiquadFilter();
  f.type = "bandpass";
  f.Q.value = 0.8;
  f.frequency.setValueAtTime(500, t);
  f.frequency.exponentialRampToValueAtTime(1800, t + 0.45);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.05, t + 0.15);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
  s.connect(f).connect(g).connect(c.destination);
  s.start(t);
}

export function playSound(name: SoundName) {
  load();
  if (!enabled || typeof window === "undefined") return;
  const c = audio();
  if (!c) return;
  const t = c.currentTime + 0.01;
  switch (name) {
    case "knock": // walnut: opening a piece
      thump(c, t, 190, 105, 0.2, 0.32);
      tap(c, t, 1100, 0.12);
      break;
    case "open": // stone settling: menu opens
      thump(c, t, 110, 62, 0.34, 0.26);
      tap(c, t, 500, 0.06);
      break;
    case "close": // lighter, higher: menu closes
      thump(c, t, 150, 95, 0.2, 0.16);
      break;
    case "tap": // any button or link: a dry, soft tick
      thump(c, t, 320, 230, 0.07, 0.07);
      tap(c, t, 2200, 0.04);
      break;
    case "switch": // lights toggle: a small wooden switch
      tap(c, t, 1800, 0.1);
      thump(c, t, 260, 170, 0.07, 0.1);
      tap(c, t + 0.06, 1100, 0.07);
      break;
    case "hover": // pointing at a piece: barely there
      thump(c, t, 520, 430, 0.06, 0.022);
      tap(c, t, 3200, 0.02);
      break;
    case "page": // moving to another page: a soft sweep of air
      sweep(c, t);
      break;
    case "sent": // two soft notes: enquiry sent
      note(c, t, 392, 1.1, 0.09);
      note(c, t + 0.16, 523.25, 1.4, 0.08);
      break;
  }
}

/* ---------- Background music ----------
   Generative ambient: slow warm chords that never repeat exactly, with a
   sparse high note now and then, all through a long reverb. Synthesised, so
   there is no audio file. Starts only from a click or tap. */

export function getMusicOn() {
  load();
  return musicEnabled;
}

export function setMusicOn(on: boolean) {
  load();
  musicEnabled = on;
  try {
    localStorage.setItem(MUSIC_KEY, on ? "on" : "off");
  } catch {}
  listeners.forEach((l) => l());
  if (on) startMusic();
  else stopMusic();
}

// Notes in Hz. Four soft chords around D major.
const CHORDS: number[][] = [
  [146.83, 220.0, 329.63, 369.99], // Dmaj9
  [123.47, 185.0, 277.18, 293.66], // Bm9
  [98.0, 146.83, 185.0, 246.94], // Gmaj7
  [110.0, 164.81, 246.94, 369.99], // A6/9
];
const PLUCKS = [587.33, 659.25, 739.99, 880.0, 987.77, 1108.73]; // D pentatonic
const CHORD_SECONDS = 10;
const MUSIC_LEVEL = 0.5;

let musicBus: GainNode | null = null;
let musicTimer: ReturnType<typeof setInterval> | null = null;
let nextChordAt = 0;
let chordIndex = 0;
let nextPluckAt = 0;

function reverb(c: AudioContext) {
  const len = Math.floor(c.sampleRate * 3.6);
  const buf = c.createBuffer(2, len, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
  }
  const conv = c.createConvolver();
  conv.buffer = buf;
  return conv;
}

function pad(c: AudioContext, bus: AudioNode, t: number, freq: number) {
  const dur = CHORD_SECONDS + 3;
  const lp = c.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 900;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(0.05, t + 3.5);
  g.gain.setValueAtTime(0.05, t + CHORD_SECONDS - 1);
  g.gain.linearRampToValueAtTime(0.0001, t + dur);
  lp.connect(g).connect(bus);
  for (const [type, detune] of [["sine", -5], ["triangle", 6]] as const) {
    const o = c.createOscillator();
    o.type = type;
    o.frequency.value = freq;
    o.detune.value = detune;
    o.connect(lp);
    o.start(t);
    o.stop(t + dur + 0.1);
  }
}

function pluck(c: AudioContext, bus: AudioNode, t: number) {
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = "sine";
  o.frequency.value = PLUCKS[Math.floor(Math.random() * PLUCKS.length)];
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.05, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 3.5);
  o.connect(g).connect(bus);
  o.start(t);
  o.stop(t + 3.6);
}

function schedule(c: AudioContext, bus: AudioNode) {
  const horizon = c.currentTime + 2;
  while (nextChordAt < horizon) {
    for (const f of CHORDS[chordIndex % CHORDS.length]) pad(c, bus, nextChordAt, f);
    chordIndex++;
    nextChordAt += CHORD_SECONDS;
  }
  while (nextPluckAt < horizon) {
    if (nextPluckAt > c.currentTime) pluck(c, bus, nextPluckAt);
    nextPluckAt += 4 + Math.random() * 4;
  }
}

export function startMusic() {
  load();
  if (!musicEnabled || musicTimer || typeof window === "undefined") return;
  const c = audio();
  if (!c) return;
  const out = c.createGain();
  out.gain.setValueAtTime(0.0001, c.currentTime);
  out.gain.linearRampToValueAtTime(MUSIC_LEVEL, c.currentTime + 3);
  const wet = c.createGain();
  wet.gain.value = 0.7;
  const rv = reverb(c);
  const dry = c.createGain();
  dry.gain.value = 0.55;
  const bus = c.createGain();
  bus.connect(dry).connect(out);
  bus.connect(rv).connect(wet).connect(out);
  out.connect(c.destination);
  musicBus = out;
  nextChordAt = c.currentTime + 0.1;
  nextPluckAt = c.currentTime + 4;
  schedule(c, bus);
  musicTimer = setInterval(() => schedule(c, bus), 1000);
}

export function stopMusic() {
  if (musicTimer) clearInterval(musicTimer);
  musicTimer = null;
  const out = musicBus;
  musicBus = null;
  if (out && ctx) {
    const t = ctx.currentTime;
    out.gain.cancelScheduledValues(t);
    out.gain.setValueAtTime(Math.max(out.gain.value, 0.0001), t);
    out.gain.linearRampToValueAtTime(0.0001, t + 1.2);
    setTimeout(() => out.disconnect(), 1500);
  }
}

export function musicRunning() {
  return musicTimer !== null;
}
