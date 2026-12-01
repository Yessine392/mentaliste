// Atelier d'exécution : routines pas à pas, quiz des étapes, répétition guidée (avec miroir caméra), journal de représentations
import { routines, MASTERY } from './data/routines.js';
import { store } from './store.js';
import { esc, shuffle, toast } from './util.js';
import { playSession } from './player.js';
import { sound } from './game.js';
import { confetti, haptic } from './fx.js';
import { questEvent } from './quests.js';

export const routineById = Object.fromEntries(routines.map((r) => [r.id, r]));
const rs = (id) => store.getData('routines', {})[id] || { studied: false, quiz: 0, reh: 0, live: [] };
function saveRs(id, patch) {
  const all = store.getData('routines', {});
  all[id] = { ...rs(id), ...patch };
  store.setData('routines', all);
}
export function stars(id) {
  const s = rs(id);
  let n = 0;
  if (s.studied) n = 1;
  if (n === 1 && s.quiz >= 80) n = 2;
  if (n === 2 && s.reh >= 5) n = 3;
  if (n === 3 && (s.live || []).length >= 3) n = 4;
  return n;
}
export const totalStars = () => routines.reduce((a, r) => a + stars(r.id), 0);
const starRow = (n) => `<span class="stars" aria-label="${n} étoiles sur 4">${[1, 2, 3, 4].map((k) => `<i class="${k <= n ? 'on' : ''}">★</i>`).join('')}</span>`;
const TIERS = { Classique: 'tier-c', Rare: 'tier-r', 'Épique': 'tier-e', 'Légendaire': 'tier-l' };

function unlocked(r, isLevelUnlocked) { return isLevelUnlocked(r.level); }

// ---------- Liste ----------
export function viewAtelier({ isLevelUnlocked }) {
  const ts = totalStars(), max = routines.length * 4;
  const mastered = routines.filter((r) => stars(r.id) >= 3).length;
  return `<header class="page-head"><h1>Atelier d'exécution</h1></header>
  <section class="card hero atelier-hero">
    <div class="rank-row"><div class="big-emoji">🖐️</div><div>
      <div class="rank-name">Votre répertoire</div>
      <div class="muted small">${mastered}/${routines.length} routines maîtrisées · ${ts}/${max} étoiles</div>
      <div class="bar"><span style="width:${Math.round((ts / max) * 100)}%"></span></div></div></div>
    <p class="small">Chaque routine est décomposée geste par geste : ce que vous faites, ce que vous dites, <strong>où est l'attention du public</strong> et le <strong>point critique</strong>. Étudiez, mémorisez, répétez, puis jouez-la en vrai pour gagner les 4 étoiles.</p>
    <div class="mastery-legend">${MASTERY.map((m) => `<span>${m.icon} ${m.name}</span>`).join('')}</div>
  </section>
  <div class="rcards">${routines.map((r) => {
    const u = unlocked(r, isLevelUnlocked), n = stars(r.id);
    return `<a class="rcard ${TIERS[r.tier]} ${u ? '' : 'locked'} ${n >= 4 ? 'gold' : ''}" href="${u ? `#atelier-${r.id}` : '#atelier'}" style="--c:${r.color}">
      <span class="rc-tier">${r.tier}</span>
      <span class="rc-icon">${u ? r.icon : '🔒'}</span>
      <strong>${esc(r.title)}</strong>
      <span class="rc-meta">${esc(r.family)} · ${r.steps.length} gestes · ${r.time}</span>
      ${u ? starRow(n) : `<span class="rc-meta">Débloquée au niveau ${r.level}</span>`}
    </a>`;
  }).join('')}</div>`;
}

// ---------- Fiche ----------
function stepHtml(s, i, n, lessonById) {
  return `<div class="step-n">Geste ${i + 1}<small>/${n}</small></div><h3 class="step-t">${esc(s.t)}</h3>
    <p class="step-do">${esc(s.do)}</p>
    ${s.say ? `<blockquote class="step-say">${esc(s.say)}</blockquote>` : ''}
    <div class="step-tags"><div class="st eyes"><b>👁️ Attention du public</b>${esc(s.eyes)}</div><div class="st key"><b>⚠️ Point critique</b>${esc(s.key)}</div>
    ${s.sci && lessonById[s.sci] ? `<a class="st sci" href="#lecon-${s.sci}"><b>🧠 Pourquoi ça marche</b>${esc(lessonById[s.sci].title)} →</a>` : ''}</div>`;
}

export function viewRoutine(id, { lessonById, isLevelUnlocked }) {
  const r = routineById[id];
  if (!r || !unlocked(r, isLevelUnlocked)) return null;
  const s = rs(id), n = stars(id);
  const live = s.live || [];
  const mt = [s.studied, s.quiz >= 80, s.reh >= 5, live.length >= 3];
  const sub = [s.studied ? 'Fait' : 'À faire', s.quiz ? `Meilleur : ${s.quiz} %` : 'À faire', `${Math.min(s.reh, 5)}/5`, `${Math.min(live.length, 3)}/3`];
  return `<header class="page-head"><a class="back" href="#atelier" aria-label="Retour">←</a><h1>${r.icon} ${esc(r.title)}</h1></header>
  <section class="card hero routine-hero ${TIERS[r.tier]}" style="--c:${r.color}">
    <div class="row between"><span class="tag">${r.tier} · ${esc(r.family)} · Niveau ${r.level}</span>${starRow(n)}</div>
    <h3>Ce que voit le public</h3><p>${esc(r.effect)}</p>
    <div class="mtrack">${MASTERY.map((m, i) => `<div class="mt ${mt[i] ? 'on' : ''}"><span>${mt[i] ? '✓' : m.icon}</span><b>${m.name}</b><em>${sub[i]}</em></div>`).join('')}</div>
    <div class="grid2 duo r-actions">
      <button class="btn primary" data-act="study">📖 Étudier</button>
      <button class="btn primary" data-act="quiz" ${s.studied ? '' : 'disabled title="Étudiez d\'abord la routine"'}>🧠 Quiz</button>
      <button class="btn ghost" data-act="rehearse">🖐️ Répéter</button>
      <button class="btn ghost" data-act="live">🎭 Je l'ai jouée</button>
    </div>
  </section>
  <div class="grid2">
    <section class="card"><h3>🧰 Matériel</h3><ul class="tight">${r.props.map((p) => `<li>${esc(p)}</li>`).join('')}</ul></section>
    <section class="card"><h3>🔧 Préparation</h3><ul class="tight">${r.prep.map((p) => `<li>${esc(p)}</li>`).join('')}</ul></section>
  </div>
  <h2 class="section">Geste par geste</h2>
  <ol class="timeline">${r.steps.map((st, i) => `<li><details ${i === 0 ? 'open' : ''}><summary><span class="tl-n">${i + 1}</span>${esc(st.t)}</summary>
    <div class="tl-body">${stepHtml(st, i, r.steps.length, lessonById)}</div></details></li>`).join('')}</ol>
  <h2 class="section">Erreurs fréquentes</h2>
  <section class="card"><ul class="tight errs">${r.errors.map((e) => `<li>${esc(e)}</li>`).join('')}</ul></section>
  <h2 class="section">Sorties si ça déraille</h2>
  <section class="card"><ul class="tight outs">${r.outs.map((e) => `<li>${esc(e)}</li>`).join('')}</ul></section>
  <h2 class="section">Exercice d'entraînement</h2>
  <section class="card exercise"><p>🏋️ ${esc(r.drill)}</p></section>
  ${r.neuro.length ? `<h2 class="section">La science derrière</h2><div class="grid2">${r.neuro.map((nid) => lessonById[nid] ? `<a class="card tool-card" href="#lecon-${nid}"><span class="tool-icon">🧠</span><strong>${esc(lessonById[nid].title)}</strong><span class="muted small">Le cerveau du spectateur</span></a>` : '').join('')}</div>` : ''}
  ${live.length ? `<h2 class="section">Vos représentations</h2><section class="card">${live.slice(-6).reverse().map((l) => `<div class="live-row"><span>${{ ok: '✅', out: '🛟', ko: '❌' }[l.res]}</span><span>${l.date}</span><span class="muted small">${{ ok: 'Réussi', out: 'Sortie utilisée', ko: 'Raté' }[l.res]}</span></div>`).join('')}</section>` : ''}
  ${r.lesson && lessonById[r.lesson] ? `<p class="muted small center">Leçon associée : <a href="#lecon-${r.lesson}">${esc(lessonById[r.lesson].title)}</a></p>` : ''}`;
}

// ---------- Exercices générés à partir des étapes ----------
export function routineExercises(r) {
  const steps = r.steps;
  const ex = [];
  for (let i = 0; i < steps.length - 1; i++) {
    const others = shuffle(steps.filter((_, k) => k !== i && k !== i + 1)).slice(0, 3).map((x) => x.t);
    const options = [steps[i + 1].t, ...others];
    ex.push({ id: `r:${r.id}:next${i}`, ex: { t: 'mcq', q: `Après « ${steps[i].t} », quel est le geste suivant ?`, options, answer: 0, explain: steps[i + 1].do } });
  }
  steps.forEach((s, i) => {
    const pool = [...new Set(steps.filter((_, k) => k !== i).map((x) => x.eyes))].filter((e) => e !== s.eyes);
    if (pool.length >= 2) ex.push({ id: `r:${r.id}:eyes${i}`, ex: { t: 'mcq', q: `Pendant « ${s.t} », où est l'attention du public ?`, options: [s.eyes, ...shuffle(pool).slice(0, 2)], answer: 0, explain: s.key } });
  });
  const ord = steps.slice(0, Math.min(6, steps.length)).map((s) => s.t);
  ex.push({ id: `r:${r.id}:order`, ex: { t: 'order', q: 'Remettez les gestes dans l’ordre', items: ord } });
  r.errors.slice(0, 2).forEach((e, i) => ex.push({ id: `r:${r.id}:err${i}`, ex: { t: 'tf', s: `Bonne pratique : ${e.charAt(0).toLowerCase()}${e.slice(1)}`, a: false, e: 'C’est une erreur fréquente de cette routine.' } }));
  return ex.map((x) => ({ kind: 'ex', ...x }));
}

// ---------- Montage ----------
export function mountRoutine(view, id, ctx) {
  const r = routineById[id];
  const html = viewRoutine(id, ctx);
  if (!html) { view.innerHTML = ctx.notFound(); return; }
  view.innerHTML = html;
  const award = (xp, msg) => { const prev = store.get().xp; store.addXp(xp); toast(`${msg} +${xp} XP`); ctx.afterProgress(prev); };
  const before = stars(id);
  const starCheck = () => { const now = stars(id); if (now > before) { confetti(); sound('done'); setTimeout(() => toast(`${'★'.repeat(now)} Nouvelle étoile : ${MASTERY[now - 1].name} !`, 3500), 900); } };
  view.querySelector('[data-act="study"]').onclick = () => {
    const items = [];
    const gen = routineExercises(r).filter((x) => x.id.includes(':next'));
    r.steps.forEach((s, i) => {
      items.push({ kind: 'step', label: `🖐️ Geste ${i + 1}/${r.steps.length}`, html: stepHtml(s, i, r.steps.length, ctx.lessonById) });
      if (i > 0 && i % 2 === 1 && gen[i - 1]) items.push(gen[i - 1]);
    });
    playSession(view, {
      title: r.title, items,
      onQuit: () => mountRoutine(view, id, ctx),
      onFinish: () => {
        const first = !rs(id).studied;
        saveRs(id, { studied: true });
        mountRoutine(view, id, ctx);
        if (first) award(10, 'Routine étudiée !');
        starCheck();
      },
    });
  };
  const q = view.querySelector('[data-act="quiz"]');
  q.onclick = () => {
    const items = shuffle(routineExercises(r)).slice(0, 8);
    playSession(view, {
      title: `Quiz · ${r.title}`, items,
      onQuit: () => mountRoutine(view, id, ctx),
      onFinish: ({ accuracy }) => {
        const best = Math.max(rs(id).quiz || 0, accuracy);
        saveRs(id, { quiz: best });
        mountRoutine(view, id, ctx);
        award(accuracy >= 80 ? 15 : 5, `Quiz : ${accuracy} %`);
        starCheck();
      },
    });
  };
  view.querySelector('[data-act="rehearse"]').onclick = () => rehearse(view, r, ctx, () => { mountRoutine(view, id, ctx); starCheck(); }, award);
  view.querySelector('[data-act="live"]').onclick = (e) => {
    const box = document.createElement('div');
    box.className = 'card live-box';
    box.innerHTML = `<p><strong>Comment s'est passée la représentation ?</strong></p>
      <div class="row"><button class="btn ghost" data-r="ok">✅ Réussi</button><button class="btn ghost" data-r="out">🛟 Sortie utilisée</button><button class="btn ghost" data-r="ko">❌ Raté</button></div>
      <p class="muted small">Même un raté compte : c'est comme ça qu'on apprend. Notez les détails dans le journal du Labo.</p>`;
    e.target.closest('.hero').after(box);
    e.target.disabled = true;
    box.querySelectorAll('[data-r]').forEach((b) => (b.onclick = () => {
      const res = b.dataset.r;
      const live = [...(rs(id).live || []), { date: new Date().toISOString().slice(0, 10), res }];
      saveRs(id, { live });
      mountRoutine(view, id, ctx);
      award({ ok: 25, out: 20, ko: 10 }[res], res === 'ko' ? 'Courage, ça compte quand même !' : 'Bravo pour cette représentation !');
      starCheck();
    }));
  };
}

// ---------- Répétition guidée ----------
function rehearse(view, r, ctx, back, award) {
  let i = 0, blind = false, stream = null;
  const t0 = Date.now();
  document.body.classList.add('playing');
  view.innerHTML = `<div class="rehearse">
    <div class="p-top"><button class="p-x" aria-label="Quitter">✕</button><div class="rh-dots">${r.steps.map((_, k) => `<i data-k="${k}"></i>`).join('')}</div><div class="rh-clock">0:00</div></div>
    <div class="rh-tools"><label class="switch small"><input type="checkbox" id="blind"><span>Sans filet (titres seuls)</span></label><button class="btn ghost small" id="cam">📷 Miroir</button></div>
    <video class="rh-cam" playsinline muted hidden></video>
    <div class="rh-body"></div>
    <div class="rh-foot"><button class="btn ghost" id="prev">←</button><button class="btn primary block big-cta" id="next">Fait ✓</button></div>
  </div>`;
  const $ = (s) => view.querySelector(s);
  const clock = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); const c = $('.rh-clock'); if (c) c.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }, 500);
  const stop = () => { clearInterval(clock); if (stream) stream.getTracks().forEach((t) => t.stop()); document.body.classList.remove('playing'); };
  const render = () => {
    const s = r.steps[i];
    view.querySelectorAll('.rh-dots i').forEach((d, k) => { d.className = k < i ? 'done' : k === i ? 'cur' : ''; });
    const b = $('.rh-body');
    b.classList.remove('in'); void b.offsetWidth; b.classList.add('in');
    b.innerHTML = blind
      ? `<div class="step-n">Geste ${i + 1}<small>/${r.steps.length}</small></div><h2 class="step-t big">${esc(s.t)}</h2><p class="muted">Faites le geste et dites le texte de mémoire.</p><button class="btn ghost small" id="peek">Voir le détail</button><div id="peekbox"></div>`
      : stepHtml(s, i, r.steps.length, ctx.lessonById);
    const pk = b.querySelector('#peek');
    if (pk) pk.onclick = () => { b.querySelector('#peekbox').innerHTML = `<p class="step-do">${esc(s.do)}</p>${s.say ? `<blockquote class="step-say">${esc(s.say)}</blockquote>` : ''}<p class="small"><b>⚠️</b> ${esc(s.key)}</p>`; pk.remove(); };
    $('#prev').disabled = i === 0;
    $('#next').textContent = i === r.steps.length - 1 ? 'Terminer la répétition ✓' : 'Fait ✓';
  };
  $('#blind').onchange = (e) => { blind = e.target.checked; render(); };
  $('#cam').onclick = async () => {
    const v = $('.rh-cam');
    if (stream) { stream.getTracks().forEach((t) => t.stop()); stream = null; v.hidden = true; return; }
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
      v.srcObject = stream; v.hidden = false; v.play();
    } catch { toast('Caméra indisponible ici. Répétez devant un vrai miroir !'); }
  };
  $('.p-x').onclick = () => { stop(); back(); };
  $('#prev').onclick = () => { if (i > 0) { i--; render(); } };
  $('#next').onclick = () => {
    sound('tap'); haptic();
    if (i < r.steps.length - 1) { i++; render(); return; }
    const secs = Math.round((Date.now() - t0) / 1000);
    clearInterval(clock);
    $('.rh-body').innerHTML = `<div class="center"><div class="big-emoji">🖐️</div><h2>Répétition terminée</h2><p class="muted">${Math.floor(secs / 60)} min ${secs % 60} s${blind ? ' · sans filet' : ''}</p>
      <p><strong>Comment c'était ?</strong></p>
      <div class="choices"><button class="choice" data-q="3">😎 Fluide, sans hésiter</button><button class="choice" data-q="2">🙂 Quelques hésitations</button><button class="choice" data-q="1">😬 À retravailler</button></div></div>`;
    $('.rh-foot').hidden = true;
    view.querySelectorAll('[data-q]').forEach((b) => (b.onclick = () => {
      const qv = Number(b.dataset.q);
      const cur = rs(r.id);
      saveRs(r.id, { reh: cur.reh + (qv >= 2 ? 1 : 0), lastReh: { q: qv, secs, blind } });
      questEvent('rehearsal');
      stop();
      back();
      award(blind ? 12 : 8, qv >= 2 ? 'Répétition validée !' : 'Répétition notée : refaites-la bientôt.');
    }));
  };
  render();
}
