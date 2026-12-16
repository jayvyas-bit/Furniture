"use client";

/* Aurelle's sound: four short material sounds, synthesised in the browser.
   Off by default, switched on by the visitor, remembered on their device.
   No audio files, nothing plays on page load, and nothing plays unless on. */

export type SoundName = "knock" | "open" | "close" | "sent";

const KEY = "sound";
const listeners = new Set<() => void>();
let enabled = false;
let loaded = false;
let ctx: AudioContext | null = null;

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    enabled = localStorage.getItem(KEY) === "on";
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
    case "sent": // two soft notes: enquiry sent
      note(c, t, 392, 1.1, 0.09);
      note(c, t + 0.16, 523.25, 1.4, 0.08);
      break;
  }
}
