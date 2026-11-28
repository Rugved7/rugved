// A synthesized V8 muscle-car engine (Web Audio API), inspired by the 2022 Batmobile:
// starter crank → lumpy idle → two revs with exhaust pops → launch with a low boom.
// No audio files: everything is generated in the browser.

/** Engine timeline in seconds. The visual animation in components/batmobile.tsx follows the same beats. */
export const BEATS = { catch: 0.55, rev1: 1.25, rev2: 2.1, launch: 2.95, gone: 4.6, end: 5.8 } as const;

function distortion(amount: number) {
  const n = 2048;
  const curve = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const x = (i * 2) / n - 1;
    curve[i] = ((3 + amount) * x * 20 * (Math.PI / 180)) / (Math.PI + amount * Math.abs(x));
  }
  return curve;
}

function noiseBuffer(ctx: AudioContext, seconds: number) {
  const buf = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return buf;
}

export function playBatmobile(): () => void {
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new AC();
  const t = ctx.currentTime + 0.05;
  const B = BEATS;

  // ── output chain ──
  const master = ctx.createGain();
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -14;
  comp.ratio.value = 6;
  master.connect(comp).connect(ctx.destination);
  master.gain.setValueAtTime(0.0001, t);
  master.gain.exponentialRampToValueAtTime(0.85, t + 0.05);
  master.gain.setValueAtTime(0.85, t + B.gone - 0.2);
  master.gain.exponentialRampToValueAtTime(0.0001, t + B.end); // drives off into the distance

  const noise = noiseBuffer(ctx, 2);
  const noiseSrc = () => {
    const s = ctx.createBufferSource();
    s.buffer = noise;
    s.loop = true;
    return s;
  };

  // ── 1) starter motor: gated, band-passed noise ──
  {
    const src = noiseSrc();
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 900;
    bp.Q.value = 2;
    const gate = ctx.createGain();
    gate.gain.value = 0.12;
    const lfo = ctx.createOscillator();
    lfo.type = "square";
    lfo.frequency.value = 13;
    const depth = ctx.createGain();
    depth.gain.value = 0.12;
    lfo.connect(depth).connect(gate.gain);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(1, t + 0.05);
    env.gain.setValueAtTime(1, t + B.catch - 0.05);
    env.gain.linearRampToValueAtTime(0, t + B.catch + 0.05);
    src.connect(bp).connect(gate).connect(env).connect(master);
    src.start(t);
    lfo.start(t);
    src.stop(t + B.catch + 0.1);
    lfo.stop(t + B.catch + 0.1);
  }

  // ── 2) the engine: detuned saw/square at firing frequency → cam lope → distortion → low-pass ──
  const oscs = [
    { type: "sawtooth" as OscillatorType, mult: 1, gain: 0.5, detune: 0 },
    { type: "square" as OscillatorType, mult: 1, gain: 0.25, detune: 12 },
    { type: "sine" as OscillatorType, mult: 0.5, gain: 0.7, detune: 0 },
    { type: "sawtooth" as OscillatorType, mult: 2, gain: 0.12, detune: -8 },
  ].map((o) => {
    const osc = ctx.createOscillator();
    osc.type = o.type;
    osc.detune.value = o.detune;
    const g = ctx.createGain();
    g.gain.value = o.gain;
    osc.connect(g);
    return { osc, g, mult: o.mult };
  });

  const lope = ctx.createGain(); // V8 "burble": amplitude wobble that speeds up with rpm
  lope.gain.value = 0.65;
  const lopeLfo = ctx.createOscillator();
  lopeLfo.type = "sine";
  const lopeDepth = ctx.createGain();
  lopeDepth.gain.value = 0.35;
  lopeLfo.connect(lopeDepth).connect(lope.gain);

  const shaper = ctx.createWaveShaper();
  shaper.curve = distortion(80);
  shaper.oversample = "4x";
  const lp = ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.Q.value = 1.4;
  const engine = ctx.createGain();
  engine.gain.setValueAtTime(0, t);
  engine.gain.setValueAtTime(0, t + B.catch - 0.02);
  engine.gain.linearRampToValueAtTime(0.55, t + B.catch + 0.08);

  oscs.forEach(({ g }) => g.connect(lope));
  lope.connect(shaper).connect(lp).connect(engine).connect(master);

  // firing-frequency automation (Hz): [time, freq]
  const curve: [number, number][] = [
    [0, 28],
    [B.catch, 30],
    [B.catch + 0.2, 95], // catches with a blip
    [B.catch + 0.5, 46], // lumpy idle
    [B.rev1, 48],
    [B.rev1 + 0.25, 235], // rev 1
    [B.rev1 + 0.75, 52],
    [B.rev2, 52],
    [B.rev2 + 0.25, 275], // rev 2
    [B.rev2 + 0.65, 58],
    [B.launch, 60],
    [B.launch + 0.95, 300], // first gear
    [B.launch + 1.05, 205], // shift
    [B.end, 345], // second gear, fading away
  ];
  const automate = (param: AudioParam, map: (f: number) => number) => {
    param.setValueAtTime(map(curve[0][1]), t);
    for (const [time, f] of curve.slice(1)) param.exponentialRampToValueAtTime(map(f), t + time);
  };
  oscs.forEach(({ osc, mult }) => automate(osc.frequency, (f) => f * mult));
  automate(lopeLfo.frequency, (f) => Math.max(4, f / 6));
  automate(lp.frequency, (f) => Math.min(3200, 180 + f * 7));
  lp.frequency.setValueAtTime(3200, t + B.gone - 0.2);
  lp.frequency.exponentialRampToValueAtTime(380, t + B.end); // muffles as it leaves

  oscs.forEach(({ osc }) => {
    osc.start(t);
    osc.stop(t + B.end + 0.1);
  });
  lopeLfo.start(t);
  lopeLfo.stop(t + B.end + 0.1);

  // ── 3) exhaust rasp: noise that swells with the revs ──
  {
    const src = noiseSrc();
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 0.9;
    automate(bp.frequency, (f) => 200 + f * 3);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.setValueAtTime(0, t + B.catch);
    g.gain.linearRampToValueAtTime(0.09, t + B.catch + 0.1);
    for (const r of [B.rev1, B.rev2]) {
      g.gain.setValueAtTime(0.09, t + r);
      g.gain.linearRampToValueAtTime(0.28, t + r + 0.25);
      g.gain.linearRampToValueAtTime(0.09, t + r + 0.6);
    }
    g.gain.setValueAtTime(0.09, t + B.launch);
    g.gain.linearRampToValueAtTime(0.32, t + B.launch + 0.6);
    src.connect(bp).connect(g).connect(master);
    src.start(t);
    src.stop(t + B.end + 0.1);
  }

  // ── 4) exhaust pops after each rev ──
  const pop = (at: number, vol: number) => {
    const src = noiseSrc();
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 1400;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t + at);
    g.gain.linearRampToValueAtTime(vol, t + at + 0.005);
    g.gain.exponentialRampToValueAtTime(0.001, t + at + 0.06);
    src.connect(bp).connect(g).connect(master);
    src.start(t + at);
    src.stop(t + at + 0.08);
  };
  [0.42, 0.55, 0.66].forEach((d) => pop(B.rev1 + d, 0.5));
  [0.38, 0.47, 0.6].forEach((d) => pop(B.rev2 + d, 0.55));

  // ── 5) launch boom: a sub drop + a burst of low noise ──
  {
    const sub = ctx.createOscillator();
    sub.type = "sine";
    sub.frequency.setValueAtTime(110, t + B.launch);
    sub.frequency.exponentialRampToValueAtTime(32, t + B.launch + 0.7);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t + B.launch);
    g.gain.linearRampToValueAtTime(0.9, t + B.launch + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, t + B.launch + 0.8);
    sub.connect(g).connect(master);
    sub.start(t + B.launch);
    sub.stop(t + B.launch + 0.85);

    const src = noiseSrc();
    const low = ctx.createBiquadFilter();
    low.type = "lowpass";
    low.frequency.value = 700;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0, t + B.launch);
    ng.gain.linearRampToValueAtTime(0.7, t + B.launch + 0.02);
    ng.gain.exponentialRampToValueAtTime(0.001, t + B.launch + 0.55);
    src.connect(low).connect(ng).connect(master);
    src.start(t + B.launch);
    src.stop(t + B.launch + 0.6);
  }

  const timer = setTimeout(() => ctx.close(), (B.end + 0.4) * 1000);
  return () => {
    clearTimeout(timer);
    ctx.close();
  };
}
