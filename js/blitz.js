// Défi éclair : 60 secondes, un maximum de bonnes réponses. Une erreur coûte 3 secondes, les séries multiplient les points.
import { esc, shuffle } from './util.js';
import { sound } from './game.js';
import { haptic, confetti } from './fx.js';
import { questEvent } from './quests.js';
import { store } from './store.js';

const DURATION = 60;

// Ne garde que les formats rapides (QCM, vrai/faux, mythe)
function toQuick(it) {
  const ex = it.ex;
  if (ex.t === 'mcq' || !ex.t) return { q: ex.q, options: ex.options, answer: ex.answer };
  if (ex.t === 'tf') return { q: ex.s, options: ['Vrai', 'Faux'], answer: ex.a ? 0 : 1, fixed: true };
  if (ex.t === 'myth') return { q: ex.s, options: ['Réalité', 'Mythe'], answer: ex.a ? 0 : 1, fixed: true };
  return null;
}

export function mountBlitz(view, pool, { onEnd }) {
  const best = store.get().toolStats.blitz?.best || 0;
  view.innerHTML = `<header class="page-head"><a class="back" href="#accueil" aria-label="Retour">←</a><h1>⚡ Défi éclair</h1></header>
    <section class="card hero center blitz-intro">
      <div class="big-emoji">⚡</div><h2>60 secondes chrono</h2>
      <p class="muted small">Répondez au plus de questions possible. Une erreur coûte <strong>3 secondes</strong>. À partir de 3 bonnes réponses d'affilée, chaque réponse vaut <strong>2 points</strong>, puis <strong>3 points</strong> à partir de 6.</p>
      <div class="end-stats"><div class="es"><span>Record</span><b>${best}</b></div><div class="es"><span>Questions</span><b>${pool.length}</b></div></div>
      <button class="btn primary block big-cta" id="go">▶ C'est parti</button></section>`;
  view.querySelector('#go').onclick = () => run(view, pool, best, onEnd);
}

function run(view, pool, best, onEnd) {
  const qs = shuffle(pool.map(toQuick).filter(Boolean));
  let i = 0, score = 0, streak = 0, maxStreak = 0, good = 0, bad = 0;
  let end = Date.now() + DURATION * 1000;
  let locked = false;
  document.body.classList.add('playing');
  view.innerHTML = `<div class="player blitz">
    <div class="p-top"><button class="p-x" aria-label="Quitter">✕</button><div class="p-bar blitz-bar"><span></span></div><div class="blitz-score"><b>0</b> pts</div></div>
    <div class="p-combo" hidden></div><div class="p-body"></div></div>`;
  const $ = (s) => view.querySelector(s);
  const bar = $('.blitz-bar span');
  const timer = setInterval(() => {
    const left = Math.max(0, end - Date.now());
    bar.style.width = `${(left / (DURATION * 1000)) * 100}%`;
    bar.classList.toggle('hot', left < 10000);
    if (left <= 0) finish();
  }, 60);
  const finish = () => {
    clearInterval(timer);
    document.body.classList.remove('playing');
    const record = score > best;
    if (record) confetti();
    sound('done');
    questEvent('blitz');
    onEnd({ score, good, bad, maxStreak, record });
  };
  $('.p-x').onclick = () => { clearInterval(timer); document.body.classList.remove('playing'); location.hash = '#accueil'; };
  const show = () => {
    if (i >= qs.length) { i = 0; qs.splice(0, qs.length, ...shuffle(qs)); }
    const q = qs[i++];
    const order = q.fixed ? q.options.map((_, k) => k) : shuffle(q.options.map((_, k) => k));
    const b = $('.p-body');
    b.classList.remove('in'); void b.offsetWidth; b.classList.add('in');
    b.innerHTML = `<h2 class="ex-q">${esc(q.q)}</h2><div class="choices ${q.fixed ? 'tf' : ''}">${order.map((k, n) => `<button class="choice ${q.fixed ? 'big' : ''}" data-k="${k}"><span class="key">${n + 1}</span>${esc(q.options[k])}</button>`).join('')}</div>`;
    locked = false;
    b.querySelectorAll('.choice').forEach((c) => (c.onclick = () => {
      if (locked) return;
      locked = true;
      const ok = Number(c.dataset.k) === q.answer;
      if (ok) {
        streak++; good++; maxStreak = Math.max(maxStreak, streak);
        const pts = streak >= 6 ? 3 : streak >= 3 ? 2 : 1;
        score += pts;
        c.classList.add('right'); sound(streak >= 3 ? 'combo' : 'ok'); haptic();
        questEvent('correct', 1, streak);
        if (streak >= 3) { const cb = $('.p-combo'); cb.hidden = false; cb.textContent = `🔥 ${streak} · ×${pts}`; cb.classList.remove('pop'); void cb.offsetWidth; cb.classList.add('pop'); }
      } else {
        streak = 0; bad++; end -= 3000;
        c.classList.add('wrong'); b.querySelector(`[data-k="${q.answer}"]`)?.classList.add('right');
        sound('ko'); haptic('ko'); $('.p-combo').hidden = true;
        view.querySelector('.player').classList.remove('shake'); void view.offsetWidth; view.querySelector('.player').classList.add('shake');
      }
      $('.blitz-score b').textContent = score;
      setTimeout(show, ok ? 260 : 750);
    }));
  };
  const onKey = (e) => {
    if (!document.body.classList.contains('playing')) { document.removeEventListener('keydown', onKey); return; }
    const n = Number(e.key);
    if (n >= 1 && n <= 4) view.querySelectorAll('.p-body .choice')[n - 1]?.click();
  };
  document.addEventListener('keydown', onKey);
  show();
}
