// Quêtes du jour : trois objectifs tirés chaque jour, un coffre quand les trois sont remplis
import { store, today } from './store.js';
import { toast } from './util.js';

const POOL = [
  { id: 'lesson1', kind: 'lesson', goal: 1, icon: '📘', text: 'Terminer 1 leçon', xp: 10 },
  { id: 'lesson2', kind: 'lesson', goal: 2, icon: '📚', text: 'Terminer 2 leçons', xp: 20 },
  { id: 'correct15', kind: 'correct', goal: 15, icon: '✅', text: 'Donner 15 bonnes réponses', xp: 15 },
  { id: 'combo6', kind: 'combo', goal: 6, icon: '🔥', text: 'Enchaîner 6 bonnes réponses d’affilée', max: true, xp: 15 },
  { id: 'atelier', kind: 'atelier', goal: 1, icon: '🛠️', text: 'Réussir une épreuve à l’Atelier des méthodes', xp: 15 },
  { id: 'eclair', kind: 'eclair', goal: 1, icon: '⚡', text: 'Jouer un Défi éclair', xp: 10 },
  { id: 'eclair12', kind: 'eclairScore', goal: 12, icon: '⚡', text: 'Marquer 12 points au Défi éclair', max: true, xp: 20 },
  { id: 'tool2', kind: 'tool', goal: 2, icon: '🧪', text: 'Faire 2 sessions au Labo', xp: 15 },
  { id: 'review', kind: 'review', goal: 1, icon: '🧠', text: 'Faire un entraînement intelligent', xp: 10 },
  { id: 'perfect', kind: 'perfect', goal: 1, icon: '💎', text: 'Finir une leçon sans erreur', xp: 20 },
];

// Tirage déterministe par date : les mêmes quêtes toute la journée
function seededPick(dateStr) {
  let h = 0;
  for (const c of dateStr) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const rnd = () => { h = (h * 1103515245 + 12345) >>> 0; return h / 4294967296; };
  const lessonQ = POOL.filter((q) => q.kind === 'lesson');
  const others = POOL.filter((q) => q.kind !== 'lesson');
  const first = lessonQ[Math.floor(rnd() * lessonQ.length)];
  const pick = [];
  while (pick.length < 2) {
    const q = others[Math.floor(rnd() * others.length)];
    if (!pick.includes(q) && !(q.kind.startsWith('eclair') && pick.some((p) => p.kind.startsWith('eclair')))) pick.push(q);
  }
  return [first, ...pick];
}

function state() {
  const all = store.getData('quests', {});
  const t = today();
  if (!all[t]) {
    // on ne garde que la journée en cours
    store.setData('quests', { [t]: { progress: {}, done: {}, chest: false } });
  }
  return store.getData('quests', {})[t];
}

export function questsToday() {
  const st = state();
  return seededPick(today()).map((q) => ({ ...q, progress: Math.min(q.goal, st.progress[q.id] || 0), done: !!st.done[q.id] }));
}

export function chestStatus() {
  const qs = questsToday();
  return { ready: qs.every((q) => q.done), opened: state().chest };
}

// Signale une action ; attribue l'XP des quêtes qui viennent d'être remplies
export function questTick(kind, n = 1) {
  const t = today();
  const all = store.getData('quests', {});
  const st = state();
  const fresh = [];
  seededPick(t).forEach((q) => {
    if (q.kind !== kind || st.done[q.id]) return;
    const cur = st.progress[q.id] || 0;
    st.progress[q.id] = q.max ? Math.max(cur, n) : cur + n;
    if (st.progress[q.id] >= q.goal) { st.done[q.id] = true; fresh.push(q); }
  });
  all[t] = st;
  store.setData('quests', { [t]: st });
  fresh.forEach((q, i) => {
    store.addXp(q.xp);
    setTimeout(() => toast(`${q.icon} Quête accomplie : ${q.text} · +${q.xp} XP`, 3200), 400 + i * 2400);
  });
  return fresh;
}

const CHEST = [
  { xp: 15, label: '+15 XP' }, { xp: 25, label: '+25 XP' }, { xp: 40, label: '+40 XP, le gros lot !' },
  { xp: 20, hearts: true, label: '+20 XP et tous vos cœurs' }, { xp: 30, label: '+30 XP' },
];
export function openChest() {
  const t = today();
  const st = state();
  if (st.chest || !chestStatus().ready) return null;
  const r = CHEST[Math.floor(Math.random() * CHEST.length)];
  st.chest = true;
  store.setData('quests', { [t]: st });
  store.setData('chests', (store.getData('chests', 0) || 0) + 1);
  store.addXp(r.xp);
  if (r.hearts) store.setData('hearts', { n: 5, ts: Date.now() });
  return r;
}
