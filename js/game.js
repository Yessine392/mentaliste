// Mécaniques de jeu : flammes (cœurs), rituel, objectif quotidien, répétition espacée, succès, sons, mascotte
import { store, today } from './store.js';

// ---------- Cœurs ----------
export const MAX_HEARTS = 5;
const REGEN_MS = 20 * 60 * 1000;

export const zen = () => !!store.get().settings.zen;

export function hearts() {
  if (zen()) return Infinity;
  const h = store.getData('hearts', { n: MAX_HEARTS, ts: Date.now() });
  if (h.n >= MAX_HEARTS) return MAX_HEARTS;
  const gained = Math.floor((Date.now() - h.ts) / REGEN_MS);
  if (gained > 0) {
    const n = Math.min(MAX_HEARTS, h.n + gained);
    store.setData('hearts', { n, ts: h.ts + gained * REGEN_MS });
    return n;
  }
  return h.n;
}
export function nextHeartIn() {
  const h = store.getData('hearts', { n: MAX_HEARTS, ts: Date.now() });
  if (hearts() >= MAX_HEARTS) return 0;
  return Math.max(0, REGEN_MS - ((Date.now() - h.ts) % REGEN_MS));
}
export function loseHeart() {
  if (zen()) return Infinity;
  const n = hearts();
  const h = store.getData('hearts', { n, ts: Date.now() });
  store.setData('hearts', { n: Math.max(0, n - 1), ts: n >= MAX_HEARTS ? Date.now() : h.ts });
  return Math.max(0, n - 1);
}
export function gainHeart(k = 1) {
  const n = hearts();
  if (n === Infinity) return;
  const h = store.getData('hearts', { n, ts: Date.now() });
  store.setData('hearts', { n: Math.min(MAX_HEARTS, n + k), ts: h.ts });
}

// ---------- Objectif quotidien ----------
export const dailyGoal = () => store.get().settings.dailyGoal || 30;
export const todayXp = () => store.get().activity[today()] || 0;

// ---------- Répétition espacée (système de Leitner) ----------
const BOX_DAYS = [0, 1, 3, 7, 16, 35];
export function srsRecord(id, ok) {
  const srs = store.getData('srs', {});
  const cur = srs[id] || { box: 0 };
  const box = ok ? Math.min(BOX_DAYS.length - 1, cur.box + 1) : 1;
  srs[id] = { box, due: Date.now() + BOX_DAYS[box] * 86400000, miss: (cur.miss || 0) + (ok ? 0 : 1) };
  store.setData('srs', srs);
}
export function srsDue() {
  const srs = store.getData('srs', {});
  return Object.entries(srs).filter(([, v]) => v.due <= Date.now()).sort((a, b) => a[1].box - b[1].box || b[1].miss - a[1].miss).map(([k]) => k);
}
export function srsStats() {
  const srs = store.getData('srs', {});
  const v = Object.values(srs);
  return { total: v.length, mastered: v.filter((x) => x.box >= 4).length, due: srsDue().length };
}

// ---------- Sons (Web Audio, sans fichier) : cloches de cristal ----------
let ac;
export function sound(kind) {
  if (store.get().settings.sound === false) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === 'suspended') ac.resume();
    const notes = {
      ok: [[784, 0], [1175, 0.08]],
      ko: [[247, 0], [233, 0.14]],
      done: [[523, 0], [659, 0.12], [784, 0.24], [1047, 0.36], [1568, 0.5]],
      tap: [[1320, 0]],
      bell: [[392, 0], [587, 0.6], [784, 1.2]],
    }[kind] || [];
    notes.forEach(([f, t]) => {
      const s = ac.currentTime + t;
      const dur = kind === 'tap' ? 0.18 : kind === 'ko' ? 0.5 : kind === 'bell' ? 3.2 : 1.4;
      const peak = kind === 'tap' ? 0.03 : kind === 'ko' ? 0.09 : 0.12;
      // fondamentale + partiel inharmonique : timbre de cloche
      [[1, 1], [2.76, 0.22]].forEach(([m, a]) => {
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = kind === 'ko' ? 'triangle' : 'sine';
        o.frequency.value = f * m;
        g.gain.setValueAtTime(0.0001, s);
        g.gain.exponentialRampToValueAtTime(peak * a, s + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, s + dur / m + 0.05);
        o.connect(g).connect(ac.destination);
        o.start(s); o.stop(s + dur + 0.1);
      });
    });
  } catch { /* audio indisponible */ }
}

// ---------- Le Veilleur (guide du voyage) ----------
export const MASCOT = '<span class="sigil" aria-hidden="true"></span>';
const LINES = {
  start: ['La nuit est claire. C’est un bon soir pour apprendre.', 'Quelques minutes d’attention valent mieux qu’une heure distraite.', 'Les plus grands ont commencé exactement ici, à la lisière.'],
  perfect: ['Sans une ombre. Votre regard s’affûte.', 'Parfait. Le ciel s’éclaire un peu plus.', 'Aucune erreur. Je n’ai rien à ajouter, et c’est rare.'],
  good: ['Bien. Les étoiles qui vous ont échappé reviendront.', 'Belle séance. Nous consoliderons demain.', 'Vous progressez. Je le vois à votre façon de regarder.'],
  combo: ['Quelle constance !', 'Votre esprit est clair ce soir.', 'Rien ne vous échappe.'],
  hearts: ['Vos flammes vacillent. Révisez un peu pour les raviver.', 'Reposez votre regard. Un entraînement rallumera une flamme.'],
  goal: ['Votre lumière du jour est recueillie.', 'Assez de lumière pour ce soir. Revenez demain veiller avec moi.'],
};
export const say = (k) => LINES[k][Math.floor(Math.random() * LINES[k].length)];

// ---------- Rituel d'observation quotidien ----------
export const ritualDone = (d = today()) => !!store.getData('rituals', {})[d];
export function ritualStreak() {
  const r = store.getData('rituals', {});
  const day = (n) => new Date(Date.now() - n * 86400000).toISOString().slice(0, 10);
  let i = r[day(0)] ? 0 : 1, n = 0;
  while (r[day(i)]) { n++; i++; }
  return n;
}
export const vigils = () => Math.max(ritualStreak(), 0);

// ---------- Succès ----------
const streakOf = (s) => Math.max(s.streak.count, ritualStreak());
export const BADGES = [
  { id: 'first', icon: '✧', name: 'La première lueur', desc: 'Allumer une première étoile', test: (s) => Object.keys(s.completed).length >= 1 },
  { id: 'ten', icon: '✶', name: 'Une constellation', desc: 'Allumer 10 étoiles', test: (s) => Object.keys(s.completed).length >= 10 },
  { id: 'half', icon: '☽', name: 'À mi-chemin du ciel', desc: 'Allumer 23 étoiles', test: (s) => Object.keys(s.completed).length >= 23 },
  { id: 'all', icon: '☉', name: 'Le ciel entier', desc: 'Allumer les 45 étoiles', test: (s) => Object.keys(s.completed).length >= 45 },
  { id: 'perfect', icon: '◇', name: 'Cristal sans faille', desc: 'Finir une leçon sans erreur', test: (s) => Object.values(s.completed).some((c) => c.score === 100) },
  { id: 'ritual1', icon: '☾', name: 'Premier rituel', desc: 'Accomplir un rituel d’observation', test: () => Object.keys(store.getData('rituals', {})).length >= 1 },
  { id: 'streak3', icon: '☾', name: 'Trois veilles', desc: '3 nuits de veille d’affilée', test: (s) => streakOf(s) >= 3 },
  { id: 'streak7', icon: '◐', name: 'Une lune entière', desc: '7 nuits de veille d’affilée', test: (s) => streakOf(s) >= 7 },
  { id: 'streak30', icon: '●', name: 'Le cycle lunaire', desc: '30 nuits de veille d’affilée', test: (s) => streakOf(s) >= 30 },
  { id: 'xp500', icon: '✦', name: '500 éclats', desc: 'Recueillir 500 éclats de lumière', test: (s) => s.xp >= 500 },
  { id: 'xp2000', icon: '✺', name: '2000 éclats', desc: 'Recueillir 2000 éclats de lumière', test: (s) => s.xp >= 2000 },
  { id: 'labo', icon: '⚗', name: 'Expérimentateur', desc: 'Mener 6 expériences différentes au Laboratoire', test: (s) => Object.keys(s.toolStats).filter((k) => k !== 'revision').length >= 6 },
  { id: 'memory', icon: '⌂', name: 'Palais de cristal', desc: '100 % au Palais de mémoire', test: (s) => (s.toolStats.palace?.best || 0) >= 100 },
  { id: 'eye', icon: '◉', name: 'Œil de lynx', desc: '80 % ou plus en micro-expressions', test: (s) => (s.toolStats.micro?.best || 0) >= 80 },
  { id: 'journal', icon: '✎', name: 'Journal de bord', desc: 'Écrire 5 entrées dans le journal', test: (s) => s.journal.length >= 5 },
  { id: 'week', icon: '❖', name: 'Une semaine de l’almanach', desc: 'Valider une semaine du programme', test: (s) => Object.values(s.data.program?.weeks || {}).some((w) => w.validated) },
  { id: 'seal1', icon: 'Ⅰ', name: 'Sceau de la Forêt', desc: 'Réussir l’Épreuve de la Clairière', test: (s) => !!s.data.trials?.[1] },
  { id: 'seal3', icon: 'Ⅲ', name: 'Sceau des Murmures', desc: 'Réussir l’Épreuve du Fil d’Ariane', test: (s) => !!s.data.trials?.[3] },
  { id: 'seal5', icon: 'Ⅴ', name: 'Sceau des Étoiles', desc: 'Réussir la Grande Représentation', test: (s) => !!s.data.trials?.[5] },
];
export function checkBadges() {
  const s = store.get();
  const got = store.getData('badges', {});
  const fresh = BADGES.filter((b) => !got[b.id] && b.test(s));
  if (fresh.length) {
    fresh.forEach((b) => (got[b.id] = today()));
    store.setData('badges', got);
  }
  return fresh;
}
