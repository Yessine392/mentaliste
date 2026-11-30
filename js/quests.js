// Quêtes du jour et coffre : trois objectifs qui changent chaque jour, un coffre quand tout est fait
import { store, today } from './store.js';
import { toast } from './util.js';

const POOL = [
  { id: 'lesson', icon: '📖', label: 'Terminer 1 leçon', target: 1 },
  { id: 'correct', icon: '✅', label: 'Donner 15 bonnes réponses', target: 15 },
  { id: 'combo', icon: '🔥', label: 'Enchaîner 7 bonnes réponses d’affilée', target: 7, max: true },
  { id: 'rehearsal', icon: '🖐️', label: 'Faire 1 répétition guidée à l’Atelier', target: 1, practice: true },
  { id: 'labo', icon: '🧪', label: 'Faire 2 sessions au Labo', target: 2, practice: true },
  { id: 'blitz', icon: '⚡', label: 'Jouer un Défi éclair', target: 1 },
  { id: 'review', icon: '🧠', label: 'Terminer un entraînement intelligent', target: 1 },
  { id: 'equivoque', icon: '🔀', label: 'Réussir 8 décisions au simulateur d’équivoque', target: 8, practice: true },
];
const XP_QUEST = { id: 'xp', icon: '⭐', label: 'Gagner 40 XP', target: 40 };

// Générateur pseudo-aléatoire stable pour la journée
function seeded(str) {
  let h = 2166136261;
  for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; };
}

function state() {
  const t = today();
  let q = store.getData('quests', null);
  if (!q || q.date !== t) {
    const rnd = seeded(t);
    const practice = POOL.filter((p) => p.practice);
    const p1 = practice[Math.floor(rnd() * practice.length)];
    const others = POOL.filter((p) => p.id !== p1.id);
    const p2 = others[Math.floor(rnd() * others.length)];
    q = { date: t, ids: ['xp', p1.id, p2.id], prog: {}, done: {}, chest: false };
    store.setData('quests', q);
  }
  return q;
}

const def = (id) => (id === 'xp' ? XP_QUEST : POOL.find((p) => p.id === id));

export function quests() {
  const q = state();
  const xpToday = store.get().activity[today()] || 0;
  return q.ids.map((id) => {
    const d = def(id);
    const n = id === 'xp' ? xpToday : q.prog[id] || 0;
    return { ...d, n: Math.min(n, d.target), done: n >= d.target, pct: Math.min(100, Math.round((n / d.target) * 100)) };
  });
}

export const chestReady = () => quests().every((x) => x.done) && !state().chest;
export const chestOpened = () => state().chest;

// Signale un événement de jeu (bonne réponse, leçon terminée, répétition…)
export function questEvent(kind, amount = 1, value = 0) {
  const q = state();
  const before = quests().filter((x) => x.done).length;
  if (kind === 'correct') {
    if (q.ids.includes('correct')) q.prog.correct = (q.prog.correct || 0) + amount;
    if (q.ids.includes('combo')) q.prog.combo = Math.max(q.prog.combo || 0, value);
  } else if (q.ids.includes(kind)) {
    q.prog[kind] = (q.prog[kind] || 0) + amount;
  }
  store.setData('quests', q);
  const now = quests();
  now.forEach((x) => {
    if (x.done && !q.done[x.id]) {
      q.done[x.id] = true;
      store.setData('quests', q);
      setTimeout(() => toast(`${x.icon} Quête réussie : ${x.label}`, 3000), 300);
    }
  });
  if (before < 3 && now.every((x) => x.done)) setTimeout(() => toast('🎁 Coffre du jour débloqué ! Ouvrez-le sur l’accueil.', 3800), 3400);
}

// Ouvre le coffre : XP + parfois un gel de série ou des cœurs
export function openChest() {
  const q = state();
  if (q.chest || !quests().every((x) => x.done)) return null;
  q.chest = true;
  store.setData('quests', q);
  const rnd = Math.random();
  const xp = 20 + Math.floor(Math.random() * 5) * 5;
  let extra = null;
  if (rnd < 0.25 && (store.getData('freezes', 0) || 0) < 2) { store.setData('freezes', (store.get().data.freezes || 0) + 1); extra = { icon: '🧊', label: 'Gel de série' }; }
  else if (rnd < 0.6) { store.setData('hearts', { n: 5, ts: Date.now() }); extra = { icon: '❤️', label: 'Cœurs rechargés' }; }
  const chests = store.getData('chests', 0) + 1;
  store.setData('chests', chests);
  return { xp, extra };
}
