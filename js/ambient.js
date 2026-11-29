// Ambiance sonore générative (Web Audio, aucun fichier) :
// un bourdon de nappes, un souffle de vent et des cloches de cristal pentatoniques.
// La tonalité change avec le chapitre du voyage.
let ac = null, master = null, verb = null, drone = [], filt = null, bellTimer = 0, on = false, chapter = 1;

// Fondamentale et gamme pentatonique de chaque chapitre
const KEYS = {
  1: { root: 110.0, scale: [0, 2, 4, 7, 9] },   // La : la forêt, douce et ouverte
  2: { root: 98.0, scale: [0, 3, 5, 7, 10] },   // Sol mineur : la cité masquée
  3: { root: 87.31, scale: [0, 2, 3, 7, 8] },   // Fa, mode sombre : le labyrinthe
  4: { root: 130.81, scale: [0, 2, 4, 7, 11] }, // Do lumineux : le palais
  5: { root: 146.83, scale: [0, 2, 4, 7, 9] },  // Ré : le théâtre des étoiles
};

function impulse(ctx, sec = 4.5) {
  const len = ctx.sampleRate * sec;
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
  }
  return buf;
}

function build() {
  ac = new (window.AudioContext || window.webkitAudioContext)();
  master = ac.createGain();
  master.gain.value = 0.0001;
  master.connect(ac.destination);
  verb = ac.createConvolver();
  verb.buffer = impulse(ac);
  const wet = ac.createGain(); wet.gain.value = 0.55;
  verb.connect(wet).connect(master);

  // Nappes : fondamentale, quinte, octave, légèrement désaccordées
  filt = ac.createBiquadFilter();
  filt.type = 'lowpass'; filt.frequency.value = 700; filt.Q.value = 0.6;
  const padGain = ac.createGain(); padGain.gain.value = 0.11;
  filt.connect(padGain); padGain.connect(master); padGain.connect(verb);
  const lfo = ac.createOscillator(), lfoG = ac.createGain();
  lfo.frequency.value = 0.05; lfoG.gain.value = 320;
  lfo.connect(lfoG).connect(filt.frequency); lfo.start();
  [[1, -4], [1.5, 3], [2, 6], [0.5, 0]].forEach(([mult, det]) => {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = mult === 0.5 ? 'sine' : 'triangle';
    o.detune.value = det;
    g.gain.value = mult === 0.5 ? 0.5 : 0.22;
    o.connect(g).connect(filt);
    o.start();
    drone.push({ o, mult });
  });

  // Vent : bruit filtré qui respire lentement
  const nb = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate);
  const nd = nb.getChannelData(0);
  for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  const noise = ac.createBufferSource(); noise.buffer = nb; noise.loop = true;
  const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 500; bp.Q.value = 0.8;
  const ng = ac.createGain(); ng.gain.value = 0.012;
  const wl = ac.createOscillator(), wlg = ac.createGain();
  wl.frequency.value = 0.08; wlg.gain.value = 0.01;
  wl.connect(wlg).connect(ng.gain); wl.start();
  noise.connect(bp).connect(ng).connect(verb);
  noise.start();
  tune(chapter, true);
}

function tune(n, instant) {
  if (!ac) return;
  const k = KEYS[n] || KEYS[1];
  drone.forEach(({ o, mult }) => o.frequency.setTargetAtTime(k.root * mult, ac.currentTime, instant ? 0.01 : 3));
}

function bell() {
  if (!on || !ac) return;
  const k = KEYS[chapter] || KEYS[1];
  const step = k.scale[Math.floor(Math.random() * k.scale.length)];
  const oct = [2, 4, 4, 8][Math.floor(Math.random() * 4)];
  const f = k.root * oct * Math.pow(2, step / 12);
  const t = ac.currentTime;
  [[1, 0.06], [2.76, 0.018], [5.4, 0.008]].forEach(([m, a]) => {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = 'sine'; o.frequency.value = f * m;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(a, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 4 / m + 1);
    o.connect(g); g.connect(verb); g.connect(master);
    o.start(t); o.stop(t + 6);
  });
  bellTimer = setTimeout(bell, 2800 + Math.random() * 6500);
}

export const ambient = {
  get on() { return on; },
  start() {
    try {
      if (!ac) build();
      if (ac.state === 'suspended') ac.resume();
      on = true;
      master.gain.cancelScheduledValues(ac.currentTime);
      master.gain.setTargetAtTime(0.55, ac.currentTime, 1.5);
      clearTimeout(bellTimer);
      bellTimer = setTimeout(bell, 1200);
    } catch { on = false; }
  },
  stop() {
    on = false;
    clearTimeout(bellTimer);
    if (ac && master) master.gain.setTargetAtTime(0.0001, ac.currentTime, 0.6);
  },
  setChapter(n) {
    if (n === chapter) return;
    chapter = n;
    tune(n);
  },
};

// Coupe l'ambiance quand l'onglet est caché
document.addEventListener('visibilitychange', () => {
  if (!ac) return;
  if (document.hidden) ac.suspend(); else if (on) ac.resume();
});
