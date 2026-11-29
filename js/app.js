import { part0 } from './data/curriculum0.js';
import { part1 } from './data/curriculum1.js';
import { part2 } from './data/curriculum2.js';
import { part3 } from './data/curriculum3.js';
import { phases, weeks } from './data/program.js';
import { ring, haptic, confetti, initSpotlight, initReadProgress } from './fx.js';
import { initSky, mistTransition } from './cosmos.js';
import { ambient } from './ambient.js';
import { MASTER, PROLOGUE, CHAPTERS, CONSTELLATIONS, MASTER_LINES, RITUAL_QUOTES, OBSERVATIONS } from './data/story.js';
import { glossary } from './data/glossary.js';
import { library, resources } from './data/library.js';
import { store, rankFor, ranks, today } from './store.js';
import { tools } from './tools/index.js';
import { esc, shuffle, toast } from './util.js';
import { exercises } from './data/exercises.js';
import { sources, lessonSources } from './data/sources.js';
import { hearts, MAX_HEARTS, gainHeart, dailyGoal, todayXp, srsDue, srsStats, sound, say, BADGES, checkBadges, nextHeartIn, ritualDone, vigils } from './game.js';
import { playSession, buildLessonItems, sceneHtml, quoteHtml } from './player.js';

// Ordre du chemin d'apprentissage (identique à celui du programme de 52 semaines)
const ORDER = ['m0', 'm2', 'm3', 'm15', 'm1', 'm4', 'm5', 'm6', 'm7', 'm8', 'm9', 'm16', 'm17', 'm10', 'm11', 'm18', 'm19', 'm12', 'm13', 'm14', 'm20'];
export const modules = [...part0, ...part1, ...part2, ...part3].sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
export const levels = [
  { n: 1, name: 'Débutant', sub: 'Fondations', color: '#9fd5c0' },
  { n: 2, name: 'Apprenti', sub: 'Psychologie, observation, présence', color: '#c9a7e3' },
  { n: 3, name: 'Praticien', sub: 'Techniques classiques', color: '#8fb8e8' },
  { n: 4, name: 'Avancé', sub: 'Prouesses, cartes, duo, psychokinèse', color: '#e6c57e' },
  { n: 5, name: 'Expert', sub: 'Spectacle, création, métier', color: '#f0a98e' },
];
const allLessons = modules.flatMap((m) => m.lessons.map((l) => ({ ...l, module: m })));
const lessonById = Object.fromEntries(allLessons.map((l) => [l.id, l]));
const moduleById = Object.fromEntries(modules.map((m) => [m.id, m]));

const XP_LESSON = 40;
const XP_PERFECT = 10;

const view = document.getElementById('view');

// ---------- Progression ----------
function levelProgress(n) {
  const ls = allLessons.filter((l) => l.module.level === n);
  const done = ls.filter((l) => store.isDone(l.id)).length;
  return { done, total: ls.length, pct: ls.length ? Math.round((done / ls.length) * 100) : 0 };
}
function isLessonUnlocked(id) {
  if (store.get().settings.unlockAll) return true;
  const i = allLessons.findIndex((l) => l.id === id);
  return i <= 0 || store.isDone(allLessons[i - 1].id) || store.isDone(id);
}
function isLevelUnlocked(n) {
  if (n === 1 || store.get().settings.unlockAll) return true;
  const first = allLessons.find((l) => l.module.level === n);
  return first ? isLessonUnlocked(first.id) : false;
}
function moduleProgress(m) {
  const done = m.lessons.filter((l) => store.isDone(l.id)).length;
  return { done, total: m.lessons.length, pct: Math.round((done / m.lessons.length) * 100) };
}
function nextLesson() {
  return allLessons.find((l) => !store.isDone(l.id) && isLessonUnlocked(l.id));
}

// ---------- Chapitres du voyage ----------
const chapterByModule = Object.fromEntries(CHAPTERS.flatMap((c) => c.modules.map((id) => [id, c])));
const chapterOf = (m) => chapterByModule[m.id] || CHAPTERS[m.level - 1];
function chapterProgress(c) {
  const ls = c.modules.flatMap((id) => moduleById[id].lessons);
  const done = ls.filter((l) => store.isDone(l.id)).length;
  return { done, total: ls.length, pct: ls.length ? Math.round((done / ls.length) * 100) : 0 };
}
const isChapterComplete = (c) => { const p = chapterProgress(c); return p.done === p.total; };
const isChapterOpen = (c) => isLessonUnlocked(moduleById[c.modules[0]].lessons[0].id);
const trialResult = (n) => store.getData('trials', {})[n] || null;

// ---------- Composants ----------
const bar = (pct, color = 'var(--accent)') => `<div class="bar"><span style="width:${pct}%;background:${color}"></span></div>`;

function header(title, back) {
  return `<header class="page-head">${back ? `<a class="back" href="${back}" aria-label="Retour">←</a>` : ''}<h1>${title}</h1></header>`;
}

// ---------- Vues ----------
const DAYS_SHORT = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
function greeting() {
  const h = new Date().getHours();
  return h < 6 ? 'Nuit profonde' : h < 12 ? 'Bonjour' : h < 18 ? 'Bel après-midi' : 'Bonsoir';
}
// Les sept dernières nuits, en phases de lune : plus la nuit a été lumineuse, plus la lune est pleine
function weekActivity() {
  const act = store.get().activity;
  const rit = store.getData('rituals', {});
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(Date.now() - (6 - i) * 86400000);
    const k = d.toISOString().slice(0, 10);
    return { label: DAYS_SHORT[d.getDay()], xp: act[k] || 0, today: i === 6, rit: !!rit[k] };
  });
  const max = Math.max(30, ...days.map((d) => d.xp));
  return `<div class="moons">${days.map((d) => { const p = d.xp ? Math.max(18, Math.round((d.xp / max) * 100)) : 0; return `<div class="${d.today ? 'today' : ''}" title="${d.xp} éclats${d.rit ? ' · rituel accompli' : ''}">
    <i class="moon" style="--p:${p}%"></i><span>${d.label}</span>${d.rit ? '<em>☾</em>' : '<em></em>'}</div>`; }).join('')}</div>`;
}

function statsBar() {
  const s = store.get();
  const h = hearts();
  return `<div class="statsbar">
    <a href="#rangs" class="stat" title="Éclats de lumière"><span class="g">✦</span><b>${s.xp}</b></a>
    <a href="#rituel" class="stat" title="Nuits de veille d’affilée"><span class="g">☾</span><b>${vigils()}</b></a>
    <a href="#revision" class="stat ${h !== Infinity && h < MAX_HEARTS ? 'low' : ''}" title="Flammes"><i class="flame" aria-hidden="true"></i><b>${h === Infinity ? '∞' : h}</b></a>
  </div>`;
}

const dayIndex = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
const dailyLine = () => MASTER_LINES[dayIndex() % MASTER_LINES.length];

function chapterSigils() {
  return `<div class="chapters-row">${CHAPTERS.map((c) => {
    const p = chapterProgress(c);
    const seal = trialResult(c.n);
    const open = isChapterOpen(c);
    return `<a class="ch-sigil ${seal ? 'sealed' : ''} ${open ? '' : 'veiled'}" href="#parcours-${c.n}" style="--c:${c.color}" title="${esc(c.name)}">
      ${ring(p.pct, { size: 58, stroke: 3, color: c.color, label: c.roman })}<span>${esc(c.name.replace(/^(La|Le|Les) /, ''))}</span></a>`;
  }).join('')}</div>`;
}

function viewHome() {
  const s = store.get();
  const r = rankFor(s.xp);
  const nl = nextLesson();
  const doneCount = Object.keys(s.completed).length;
  const goal = dailyGoal(), tx = todayXp();
  const goalPct = Math.min(100, Math.round((tx / goal) * 100));
  const cw = currentWeek();
  const wk = weeks[cw - 1];
  const ws = weekStatus(wk);
  const due = srsDue().length;
  const suggestions = shuffle(tools.filter((t) => isLevelUnlocked(t.level))).slice(0, 2);
  const rit = ritualDone();
  const v = vigils();
  const ch = nl ? chapterOf(nl.module) : CHAPTERS[CHAPTERS.length - 1];
  const cons = nl ? CONSTELLATIONS[nl.module.id] : null;
  const pendingTrial = CHAPTERS.find((c) => isChapterComplete(c) && !trialResult(c.n));
  return `
  <header class="obs-head">
    <div class="eyebrow">${greeting()}, voyageur</div>
    <h1 class="display">L’Observatoire</h1>
  </header>
  ${statsBar()}
  <section class="card master-card"><span class="sigil lg" aria-hidden="true"></span>
    <div><div class="eyebrow">${MASTER.name} · parole du jour</div><p class="master-say">« ${esc(dailyLine())} »</p></div></section>
  <a class="card ritual-card ${rit ? 'done' : ''}" href="#rituel">
    <i class="moon big" style="--p:${rit ? 100 : 35}%"></i>
    <div><div class="eyebrow">Rituel d’observation · 2 min</div>
      <strong>${rit ? 'Accompli cette nuit' : 'Ouvrez la séance par le regard'}</strong>
      <span class="muted small">${v ? `${v} nuit${v > 1 ? 's' : ''} de veille d’affilée` : 'Chaque rituel compte comme une nuit de veille'}</span></div>
    <span class="go">${rit ? '✓' : '→'}</span></a>
  <section class="card hero journey" style="--c:${ch.color}">
    <div class="eyebrow">Chapitre ${ch.roman} · ${esc(ch.name)}</div>
    ${nl ? `<h2 class="display-sm">${esc(cons.name)}</h2><p class="muted small">Prochaine étoile : <span class="ivory">${esc(nl.title)}</span></p>`
      : '<h2 class="display-sm">Le ciel entier brille</h2><p class="muted small">Toutes les étoiles sont allumées. Entretenez-les par la révision.</p>'}
    <div class="rank-row">
      ${ring(goalPct, { size: 74, stroke: 4, label: goalPct >= 100 ? '✦' : `${tx}` })}
      <div><div class="muted small">Lumière de la nuit</div><div class="rank-name">${tx} / ${goal} ✦</div>
      <p class="mascot-say small">${goalPct >= 100 ? say('goal') : say('start')}</p></div>
    </div>
    ${pendingTrial ? `<a class="btn primary block big-cta" href="#epreuve-${pendingTrial.n}">Affronter ${esc(pendingTrial.trial.name.replace(/^L’/, 'l’').replace(/^La /, 'la '))}</a>` : ''}
    ${nl ? `<a class="btn ${pendingTrial ? 'ghost' : 'primary'} block big-cta" href="#jouer-${nl.id}">${doneCount ? 'Reprendre le voyage' : 'Commencer le voyage'}</a>` : '<a class="btn primary block big-cta" href="#revision">Mémoire des étoiles</a>'}
  </section>
  <h2 class="section">Les cinq chapitres</h2>
  ${chapterSigils()}
  <div class="grid2 duo">
    <a class="card tool-card" href="#revision"><span class="tool-icon g">✦</span><strong>Mémoire des étoiles</strong><span class="muted small">${due ? `${due} étoile${due > 1 ? 's' : ''} pâlissent` : 'Révision espacée de vos points faibles'}</span></a>
    <a class="card tool-card" href="#semaine-${cw}"><span class="tool-icon g">☽</span><strong>Almanach · semaine ${cw}</strong><span class="muted small">${esc(wk.title)}</span>${bar(ws.pct)}</a>
  </div>
  <h2 class="section">Les sept dernières nuits</h2>
  <div class="card">${weekActivity()}</div>
  <h2 class="section">Votre grade</h2>
  <a class="card module" href="#rangs"><span class="mod-icon g">${r.icon}</span><div class="mod-body"><strong>${r.name}</strong>
    <div class="muted small">${r.next ? `${r.next.xp - s.xp} éclats avant « ${r.next.name} »` : 'Grade ultime atteint'} · ${doneCount}/${allLessons.length} étoiles</div>
    ${bar(r.next ? Math.round(((s.xp - r.xp) / (r.next.xp - r.xp)) * 100) : 100)}</div></a>
  <h2 class="section">Expériences suggérées</h2>
  <div class="grid2">
    ${suggestions.map((t) => `<a class="card tool-card" href="#labo-${t.id}"><span class="tool-icon">${t.icon}</span><strong>${t.name}</strong><em class="hypo">${esc(HYPOTHESES[t.id] || t.desc)}</em></a>`).join('')}
  </div>`;
}

// ---------- Programme 52 semaines ----------
const prog = () => store.getData('program', { start: null, weeks: {} });
function currentWeek() {
  const p = prog();
  if (p.manual) return p.manual;
  if (!p.start) return 1;
  const n = Math.floor((Date.now() - new Date(p.start).getTime()) / (7 * 86400000)) + 1;
  return Math.min(52, Math.max(1, n));
}
function weekStatus(wk) {
  const st = prog().weeks[wk.n] || {};
  const days = st.days || [];
  const daysDone = days.filter(Boolean).length;
  const lessonsDone = wk.lessons.filter((id) => store.isDone(id)).length;
  const parts = [daysDone / 7, wk.lessons.length ? lessonsDone / wk.lessons.length : 1, st.challenge ? 1 : 0];
  const pct = Math.round((parts.reduce((a, b) => a + b, 0) / 3) * 100);
  const done = daysDone >= 5 && lessonsDone === wk.lessons.length && !!st.challenge;
  return { days, daysDone, lessonsDone, challenge: !!st.challenge, pct, done };
}
function saveWeek(n, patch) {
  const p = prog();
  p.weeks[n] = { ...(p.weeks[n] || {}), ...patch };
  if (!p.start) p.start = new Date().toISOString().slice(0, 10);
  store.setData('program', p);
}

function viewProgramme() {
  const cw = currentWeek();
  const doneWeeks = weeks.filter((w) => weekStatus(w).done).length;
  const totalMin = weeks.reduce((a, w) => a + w.d.reduce((x, d) => x + d[1], 0) * 7, 0);
  return header('L’Almanach') + `
  <section class="card hero">
    <div class="rank-row">${ring(Math.round((doneWeeks / 52) * 100), { size: 84, stroke: 8, label: `${doneWeeks}/52` })}
      <div><div class="rank-name">Une année pour devenir mentaliste</div>
      <div class="muted small">5 phases · 45 leçons · ${Math.round(totalMin / 60)} h de pratique guidée · 6 jalons de représentation</div></div></div>
    <p class="small muted">Chaque semaine : des leçons, une pratique quotidienne de 20 à 35 minutes et un défi concret. Une semaine est validée avec ses leçons, au moins 5 jours de pratique et le défi réussi.</p>
    <div class="row"><a class="btn primary" href="#semaine-${cw}">Semaine ${cw} →</a><button class="btn ghost" id="restart">${prog().start ? 'Recommencer à la semaine 1' : 'Démarrer aujourd’hui'}</button></div>
  </section>
  ${phases.map((ph) => `<section class="level">
    <div class="level-head"><span class="lv-badge" style="background:${ph.color}">${ph.n}</span>
      <div><h2>${esc(ph.name)}</h2><div class="muted small">Semaines ${ph.weeks[0]} à ${ph.weeks[1]} · ${esc(ph.goal)}</div></div></div>
    <div class="weeks-grid">${weeks.filter((w) => w.n >= ph.weeks[0] && w.n <= ph.weeks[1]).map((w) => { const st = weekStatus(w); return `
      <a class="week-cell ${st.done ? 'done' : ''} ${w.n === cw ? 'current' : ''} ${w.milestone ? 'milestone' : ''}" href="#semaine-${w.n}" style="--c:${ph.color}">
        <span class="wn">${st.done ? '✓' : w.n}</span><span class="wt">${esc(w.title)}</span>
        <span class="wbar"><i style="width:${st.pct}%"></i></span>
      </a>`; }).join('')}</div></section>`).join('')}`;
}
function mountProgramme() {
  const b = view.querySelector('#restart');
  b.onclick = () => {
    if (prog().start && !b.dataset.confirm) { b.dataset.confirm = '1'; b.textContent = 'Confirmer (la progression des semaines sera effacée)'; return; }
    store.setData('program', { start: new Date().toISOString().slice(0, 10), weeks: {} });
    toast('Programme démarré : semaine 1 !');
    route();
  };
}

function viewWeek(n) {
  const wk = weeks[n - 1];
  if (!wk) return notFound();
  const ph = phases.find((p) => n >= p.weeks[0] && n <= p.weeks[1]);
  const st = weekStatus(wk);
  const t = tools;
  const dayLabels = ['J1', 'J2', 'J3', 'J4', 'J5', 'J6', 'J7'];
  const daily = wk.d.reduce((a, d) => a + d[1], 0);
  return header(`Semaine ${n}`, '#programme') + `
  <div class="muted small crumbs">Phase ${ph.n} · ${esc(ph.name)}${wk.milestone ? ' · 🎯 Semaine jalon' : ''}</div>
  <section class="card hero">
    <div class="rank-row">${ring(st.pct, { size: 76, stroke: 8, color: ph.color, label: `${st.pct}%` })}
    <div><div class="rank-name">${esc(wk.title)}</div><div class="muted small">${esc(wk.focus)}</div></div></div>
  </section>
  ${wk.lessons.length ? `<h2 class="section">Leçons</h2>${wk.lessons.map((id) => { const l = lessonById[id]; const d = store.isDone(id); return `
    <a class="card lesson-item ${d ? 'done' : ''}" href="#lecon-${id}"><span class="num">${d ? '✓' : '•'}</span>
      <div><strong>${esc(l.title)}</strong><div class="muted small">${l.module.icon} ${esc(l.module.title)} · ${l.duration} min</div></div></a>`; }).join('')}`
    : '<h2 class="section">Leçons</h2><p class="card muted small">Semaine de consolidation : pas de nouvelle leçon, place à la pratique.</p>'}
  <h2 class="section">Pratique quotidienne · ${daily} min</h2>
  <section class="card">
    ${wk.d.map(([tool, min, what]) => { const tt = tool && t.find((x) => x.id === tool); return `
      <div class="drill">${tt ? `<a class="tool-icon" href="#labo-${tool}" title="${esc(tt.name)}">${tt.icon}</a>` : '<span class="tool-icon">🏋️</span>'}
        <div><strong>${min} min</strong>${tt ? ` · <a href="#labo-${tool}">${esc(tt.name)}</a>` : ''}<div class="muted small">${esc(what)}</div></div></div>`; }).join('')}
    <div class="days">${dayLabels.map((d, i) => `<button class="day ${st.days[i] ? 'on' : ''}" data-day="${i}" aria-pressed="${!!st.days[i]}">${st.days[i] ? '✓' : d}</button>`).join('')}</div>
    <p class="muted small center">Cochez chaque jour de pratique (5 jours minimum pour valider la semaine).</p>
  </section>
  <h2 class="section">Défi de la semaine</h2>
  <label class="card challenge ${st.challenge ? 'on' : ''}"><input type="checkbox" id="chal" ${st.challenge ? 'checked' : ''}><span>${esc(wk.challenge)}</span></label>
  <div class="row between">
    ${n > 1 ? `<a class="btn ghost" href="#semaine-${n - 1}">← S${n - 1}</a>` : '<span></span>'}
    <button class="btn ghost small" id="setcur">${currentWeek() === n ? '📍 Semaine en cours' : 'Définir comme semaine en cours'}</button>
    ${n < 52 ? `<a class="btn ghost" href="#semaine-${n + 1}">S${n + 1} →</a>` : '<span></span>'}
  </div>`;
}
function mountWeek(n) {
  const wk = weeks[n - 1];
  if (!wk) return;
  const before = weekStatus(wk).done;
  const after = () => {
    const now = weekStatus(wk).done;
    if (!before && now) { const prev = store.get().xp; saveWeek(n, { validated: true }); store.addXp(30); confetti(); sound('done'); toast(`Semaine ${n} de l’almanach validée · +30 ✦`, 3500); afterProgress(prev); }
    route();
  };
  view.querySelectorAll('[data-day]').forEach((b) => (b.onclick = () => {
    const days = [...(prog().weeks[n]?.days || [])];
    const i = Number(b.dataset.day);
    days[i] = !days[i];
    haptic();
    if (days[i]) store.addXp(5);
    saveWeek(n, { days });
    after();
  }));
  view.querySelector('#chal').onchange = (e) => { haptic(); saveWeek(n, { challenge: e.target.checked }); after(); };
  view.querySelector('#setcur').onclick = () => {
    const p = prog();
    if (!p.start) p.start = new Date().toISOString().slice(0, 10);
    p.manual = n;
    store.setData('program', p);
    toast(`Semaine ${n} définie comme semaine en cours`);
    route();
  };
}

// ---------- Carte du ciel : chapitres, constellations et étoiles ----------
function seeded(str) {
  let h = 2166136261;
  for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h ^= h >>> 13; return (h >>> 0) / 4294967296; };
}
function constellationHtml(m, next) {
  const rnd = seeded(m.id + 'constellation');
  const STEP = 88, TOP = 40;
  const flip = rnd() < 0.5 ? 0 : 1;
  const pts = m.lessons.map((l, i) => {
    const right = (i + flip) % 2 === 1;
    return { l, x: right ? 64 + rnd() * 16 : 16 + rnd() * 16, y: TOP + i * STEP + (rnd() - 0.5) * 18 };
  });
  const H = TOP + (pts.length - 1) * STEP + 48;
  const dust = Array.from({ length: 16 }, () => `<circle cx="${(rnd() * 100).toFixed(1)}" cy="${(rnd() * H).toFixed(1)}" r="${(0.25 + rnd() * 0.5).toFixed(2)}" />`).join('');
  const lines = pts.slice(1).map((p, i) => {
    const a = pts[i];
    const lit = store.isDone(a.l.id) && store.isDone(p.l.id);
    return `<line x1="${a.x}" y1="${a.y}" x2="${p.x}" y2="${p.y}" class="${lit ? 'lit' : ''}" vector-effect="non-scaling-stroke"/>`;
  }).join('');
  const stars = pts.map((p) => {
    const done = store.isDone(p.l.id), open = isLessonUnlocked(p.l.id), cur = next && next.id === p.l.id;
    const cls = done ? 'done' : cur ? 'current' : open ? 'open' : 'locked';
    const side = p.x < 50 ? `left:calc(${p.x}% + 24px);right:6px;text-align:left` : `right:calc(${100 - p.x}% + 24px);left:6px;text-align:right`;
    return `<a class="star ${cls}" style="left:${p.x}%;top:${p.y}px" href="${open ? `#lecon-${p.l.id}` : `#module-${m.id}`}" aria-label="${esc(p.l.title)}${done ? ' (allumée)' : open ? '' : ' (encore voilée)'}"><i></i></a>
      <span class="star-label ${cls}" style="top:${p.y}px;${side}">${cur ? '<b>Prochaine étoile</b>' : ''}${esc(p.l.title)}</span>`;
  }).join('');
  return `<div class="sky-field" style="height:${H}px"><svg viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true"><g class="dust">${dust}</g><g class="links">${lines}</g></svg>${stars}</div>`;
}

function trialCard(c) {
  const res = trialResult(c.n), ready = isChapterComplete(c) || store.get().settings.unlockAll;
  const p = chapterProgress(c);
  return `<a class="card trial-card ${res ? 'sealed' : ready ? 'ready' : 'locked'}" href="#epreuve-${c.n}" style="--c:${c.color}">
    ${sealSvg(c, !!res)}
    <div><div class="eyebrow">Épreuve du chapitre ${c.roman}</div><strong>${esc(c.trial.name)}</strong>
    <span class="muted small">${res ? `${esc(c.trial.seal)} obtenu · ${res.score} %` : ready ? 'Le Veilleur vous attend' : `Allumez les ${p.total} étoiles du chapitre (${p.done}/${p.total})`}</span></div></a>`;
}

function sealSvg(c, lit, size = 56) {
  return `<svg class="seal ${lit ? 'lit' : ''}" width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true">
    <circle cx="32" cy="32" r="29" class="s-out"/><circle cx="32" cy="32" r="23" class="s-in"/>
    ${Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return `<line x1="${32 + Math.cos(a) * 24.5}" y1="${32 + Math.sin(a) * 24.5}" x2="${32 + Math.cos(a) * 27.5}" y2="${32 + Math.sin(a) * 27.5}"/>`; }).join('')}
    <text x="32" y="33" text-anchor="middle" dominant-baseline="central">${c.roman}</text></svg>`;
}

function viewParcours() {
  const next = nextLesson();
  return header('La Carte du ciel') + statsBar() + `<p class="muted intro-line">Chaque leçon est une étoile. Allumez-les une à une : elles dessinent les constellations de votre esprit, chapitre après chapitre.</p>` +
    CHAPTERS.map((c) => {
      const p = chapterProgress(c);
      const open = isChapterOpen(c);
      return `<section class="chapter ${open ? '' : 'veiled'}" id="ch-${c.n}" style="--c:${c.color}">
        <header class="chapter-head">
          <div class="roman">${c.roman}</div>
          <div class="eyebrow">Chapitre ${c.roman} · ${esc(c.tagline)}</div>
          <h2 class="display">${esc(c.name)}</h2>
          ${quoteHtml(c.epigraph)}
          <p class="small muted">${esc(c.intro)}</p>
          <div class="ch-prog">${bar(p.pct, c.color)}<span class="small muted">${p.done}/${p.total} étoiles</span></div>
        </header>
        ${c.modules.map((id) => {
          const m = moduleById[id];
          const cons = CONSTELLATIONS[id];
          const mp = moduleProgress(m);
          return `<div class="constellation">
            <a class="cons-head" href="#module-${m.id}"><span class="eyebrow">Constellation · ${mp.done}/${mp.total}</span><strong>${esc(cons.name)}</strong><span class="muted small">${m.icon} ${esc(m.title)}</span></a>
            ${constellationHtml(m, next)}</div>`;
        }).join('')}
        ${trialCard(c)}
      </section>`;
    }).join('') + `<div class="path-end"><span class="g">☉</span><div class="muted small">Au bout du ciel, le grade de Maître des Étoiles.</div></div>`;
}

function viewModule(id) {
  const m = moduleById[id];
  if (!m) return notFound();
  const c = chapterOf(m);
  const cons = CONSTELLATIONS[id];
  return header(esc(cons.name), `#parcours-${c.n}`) + `
    <div class="eyebrow crumbs" style="--c:${c.color}">Chapitre ${c.roman} · ${esc(c.name)} · ${m.icon} ${esc(m.title)}</div>
    <section class="card scene-card" style="--c:${c.color}">${sceneHtml({ text: cons.scene, quote: cons.quote })}</section>
    <section class="card science"><div class="eyebrow">⚗ Ce que dit la science</div><p>${esc(cons.science)}</p></section>
    <h2 class="section">Les étoiles de la constellation</h2>
    <ol class="lesson-list">
      ${m.lessons.map((l, i) => { const d = store.get().completed[l.id]; const u = isLessonUnlocked(l.id); return `
        <li><a class="card lesson-item ${d ? 'done' : ''} ${u ? '' : 'disabled'}" href="#lecon-${l.id}">
          <span class="num">${d ? '✦' : u ? i + 1 : '·'}</span>
          <div><strong>${esc(l.title)}</strong><div class="muted small">≈ ${lessonMinutes(l)} min · ${lessonExCount(l)} expériences${d ? ` · précision ${d.score} %` : ''}</div></div>
        </a></li>`; }).join('')}
    </ol>
    <p class="muted small">${esc(m.summary)}</p>`;
}

const lessonExCount = (l) => l.quiz.length + (exercises[l.id] || []).length;
const lessonMinutes = (l) => Math.max(4, Math.round(lessonExCount(l) * 0.6 + l.content.length / 1400));

function sourcesHtml(id) {
  const ids = lessonSources[id] || [];
  if (!ids.length) return '';
  return `<details class="card sources"><summary>Sources de cette leçon (${ids.length})</summary><ul>${ids.map((k) => sources[k] ? `<li><span class="tag">${sources[k].kind}</span> ${esc(sources[k].ref)}</li>` : '').join('')}</ul></details>`;
}

function viewLesson(id) {
  const l = lessonById[id];
  if (!l) return notFound();
  if (!isLessonUnlocked(id)) return header('Étoile voilée', '#parcours') + `<p class="card">Cette étoile est encore voilée. Allumez d'abord la précédente sur la carte du ciel (ou activez « Tout dévoiler » dans les Réglages).</p>`;
  const m = l.module;
  const c = chapterOf(m);
  const cons = CONSTELLATIONS[m.id];
  const d = store.get().completed[id];
  return header(esc(l.title), `#module-${m.id}`) + `
    <section class="card hero lesson-intro" style="--c:${c.color}">
      <div class="eyebrow">Chapitre ${c.roman} · ${esc(cons.name)}</div>
      ${quoteHtml(cons.quote)}
      <div class="intro-stats"><span>≈ ${lessonMinutes(l)} min</span><span>${lessonExCount(l)} expériences</span><span>+${d ? 10 : XP_LESSON} ✦</span></div>
      <a class="btn primary block big-cta" href="#jouer-${id}">${d ? 'Raviver cette étoile' : 'Entrer dans la leçon'}</a>
      ${d ? `<div class="muted small center">Étoile allumée · précision ${d.score} %</div>` : ''}
    </section>
    <section class="card exercise"><h3>☾ Mission pratique</h3><p>${esc(l.exercise)}</p>
      <button class="btn ghost" data-journal="${l.id}">✎ Consigner dans le journal de bord</button></section>
    <details class="card fiche"><summary>Lire la fiche complète</summary><article class="lesson">${l.content}</article>
      <h3>À graver dans la mémoire</h3><ul>${l.keyPoints.map((k) => `<li>${esc(k)}</li>`).join('')}</ul></details>
    ${sourcesHtml(id)}`;
}

function mountLesson(id) {
  const btn = view.querySelector('[data-journal]');
  if (btn) btn.onclick = () => { try { sessionStorage.setItem('journalPrefill', lessonById[id].title); } catch { /* indisponible */ } location.hash = '#labo-journal'; };
}

function endScreen({ title, xp, accuracy, maxCombo, extra = '', actions, line }) {
  const perfect = accuracy === 100;
  return `<section class="card result center end">
    <div class="big glyph">${perfect ? '◇' : accuracy >= 70 ? '✦' : '☾'}</div>
    <h2 class="display-sm">${esc(title)}</h2>
    <div class="master-line"><span class="sigil" aria-hidden="true"></span><p>${esc(line || (perfect ? say('perfect') : say('good')))}</p></div>
    <div class="end-stats">
      <div class="es xp"><span>Lumière</span><b>+${xp} ✦</b></div>
      <div class="es acc"><span>Précision</span><b>${accuracy} %</b></div>
      <div class="es combo"><span>Série</span><b>${maxCombo}</b></div>
    </div>
    ${extra}${actions}</section>`;
}

function afterProgress(prevXp) {
  checkRankUp(prevXp);
  const goal = dailyGoal();
  const before = (store.get().activity[new Date().toISOString().slice(0, 10)] || 0) - (store.get().xp - prevXp);
  if (before < goal && todayXp() >= goal) setTimeout(() => { confetti(); toast('✦ Lumière de la nuit recueillie', 3500); }, 600);
  checkBadges().forEach((b, i) => setTimeout(() => toast(`${b.icon} Relique obtenue : ${b.name}`, 3500), 1400 + i * 1800));
}

function mountPlay(id) {
  const l = lessonById[id];
  if (!l || !isLessonUnlocked(id)) { view.innerHTML = notFound(); return; }
  if (hearts() === 0) { location.hash = `#lecon-${id}`; toast('Vos flammes sont éteintes : entraînez-vous pour en raviver une'); return; }
  const m = l.module, c = chapterOf(m), cons = CONSTELLATIONS[m.id];
  const items = buildLessonItems(l, exercises[id] || []);
  const fresh = !store.isDone(id);
  if (m.lessons[0].id === id) items.unshift({ kind: 'scene', eyebrow: `Constellation · ${m.title}`, title: cons.name, text: cons.scene, quote: cons.quote, cta: 'Entrer dans la scène' });
  if (fresh && c.modules[0] === m.id && m.lessons[0].id === id) items.unshift({ kind: 'scene', eyebrow: `Chapitre ${c.roman}`, title: c.name, text: c.intro, quote: c.epigraph, cta: 'Commencer le chapitre' });
  const wasComplete = isChapterComplete(c);
  playSession(view, {
    title: l.title,
    items,
    onQuit: () => { location.hash = `#lecon-${id}`; },
    onFinish: ({ accuracy, maxCombo }) => {
      const prev = store.get().xp;
      const first = store.completeLesson(id, accuracy);
      const xp = first ? XP_LESSON + (accuracy === 100 ? XP_PERFECT : 0) : 10;
      store.addXp(xp);
      sound('done'); confetti();
      const nxt = allLessons[allLessons.findIndex((x) => x.id === id) + 1];
      const trialNow = !wasComplete && isChapterComplete(c) && !trialResult(c.n);
      view.innerHTML = endScreen({
        title: first ? 'Une étoile s’allume' : 'L’étoile brille à nouveau', xp, accuracy, maxCombo,
        extra: `${trialNow ? `<a class="card trial-call" href="#epreuve-${c.n}" style="--c:${c.color}">${sealSvg(c, false, 48)}<div><strong>Toutes les étoiles du chapitre ${c.roman} sont allumées.</strong><span class="small muted">${esc(c.trial.name)} vous attend.</span></div></a>` : ''}
          <div class="card mission"><strong>☾ Mission pratique</strong><p class="small">${esc(l.exercise)}</p></div>`,
        actions: `${trialNow ? `<a class="btn primary block" href="#epreuve-${c.n}">Affronter l’épreuve</a>` : nxt ? `<a class="btn primary block" href="#jouer-${nxt.id}">Étoile suivante</a>` : ''}<a class="btn ghost block" href="#parcours-${c.n}">Retour à la carte du ciel</a>`,
      });
      afterProgress(prev);
    },
  });
}

// ---------- Épreuves de fin de chapitre ----------
const TRIAL_PASS = 80;
function viewTrial(n) {
  const c = CHAPTERS[n - 1];
  if (!c) return notFound();
  const res = trialResult(n);
  const p = chapterProgress(c);
  const ready = isChapterComplete(c) || store.get().settings.unlockAll;
  return header(esc(c.trial.name), `#parcours-${n}`) + `
  <section class="card trial-intro center" style="--c:${c.color}">
    ${sealSvg(c, !!res, 108)}
    <div class="eyebrow">Chapitre ${c.roman} · ${esc(c.name)}</div>
    ${sceneHtml({ text: c.trial.intro, quote: c.epigraph })}
    <p class="small muted">12 expériences tirées de tout le chapitre. Il faut ${TRIAL_PASS} % de réussite pour recevoir le ${esc(c.trial.seal)}.</p>
    ${ready ? `<button class="btn primary block big-cta" id="go">${res ? 'Rejouer l’épreuve' : 'Affronter l’épreuve'}</button>` : `<p class="card lock-note">Allumez d’abord toutes les étoiles du chapitre (${p.done}/${p.total}).</p>`}
    ${res ? `<p class="small">${esc(c.trial.seal)} obtenu le ${esc(res.date)} · ${res.score} %</p>` : ''}
  </section>`;
}
function mountTrial(n) {
  const b = view.querySelector('#go');
  if (b) b.onclick = () => startTrial(n);
}
function startTrial(n) {
  const c = CHAPTERS[n - 1];
  if (hearts() === 0) { toast('Vos flammes sont éteintes : entraînez-vous pour en raviver une'); return; }
  const ids = new Set(c.modules.flatMap((mid) => moduleById[mid].lessons.map((l) => l.id)));
  const pool = shuffle(Object.values(allExerciseItems()).filter((x) => ids.has(x.lesson)));
  // Au moins une expérience par leçon quand c'est possible, puis complément au hasard
  const picked = [], seen = new Set();
  pool.forEach((x) => { if (!seen.has(x.lesson) && picked.length < 12) { seen.add(x.lesson); picked.push(x); } });
  pool.forEach((x) => { if (picked.length < 12 && !picked.includes(x)) picked.push(x); });
  playSession(view, {
    title: c.trial.name,
    items: [{ kind: 'scene', eyebrow: `Épreuve · chapitre ${c.roman}`, title: c.trial.name, text: c.trial.intro, cta: 'Je suis prêt' }, ...shuffle(picked)],
    onQuit: () => { location.hash = `#epreuve-${n}`; },
    onFinish: ({ accuracy, maxCombo }) => {
      const prev = store.get().xp;
      const pass = accuracy >= TRIAL_PASS;
      const trials = store.getData('trials', {});
      const first = pass && !trials[n];
      if (pass && (!trials[n] || accuracy > trials[n].score)) { trials[n] = { score: accuracy, date: new Date().toISOString().slice(0, 10) }; store.setData('trials', trials); }
      const xp = first ? 60 : pass ? 10 : 5;
      store.addXp(xp);
      if (pass) { sound('bell'); confetti(140); } else sound('done');
      const nextCh = CHAPTERS[n];
      view.innerHTML = endScreen({
        title: pass ? `${c.trial.seal} obtenu` : 'Pas encore…', xp, accuracy, maxCombo,
        line: pass ? c.trial.win : `Il manque un peu de clarté (${TRIAL_PASS} % requis). Revoyez les étoiles qui vous ont échappé, puis revenez. Je ne bouge pas d’ici.`,
        extra: pass ? `<div class="seal-reveal">${sealSvg(c, true, 120)}</div>` : '',
        actions: pass
          ? `${nextCh ? `<a class="btn primary block" href="#parcours-${nextCh.n}">Vers ${esc(nextCh.name.replace(/^La /, 'la ').replace(/^Le /, 'le '))}</a>` : '<a class="btn primary block" href="#succes">Voir vos reliques</a>'}<a class="btn ghost block" href="#accueil">Retour à l’Observatoire</a>`
          : `<button class="btn primary block" id="again">Réessayer</button><a class="btn ghost block" href="#revision">Réviser d’abord</a>`,
      });
      const again = view.querySelector('#again');
      if (again) again.onclick = () => startTrial(n);
      afterProgress(prev);
    },
  });
}

// ---------- Rituel d'observation quotidien ----------
function viewRitual() {
  const r = store.getData('rituals', {});
  const v = vigils();
  const nights = Array.from({ length: 14 }, (_, i) => { const k = new Date(Date.now() - (13 - i) * 86400000).toISOString().slice(0, 10); return `<i class="${r[k] ? 'on' : ''}" title="${k}"></i>`; }).join('');
  return header('Rituel d’observation', '#accueil') + `
  <section class="card ritual center" id="ritual">
    <i class="moon huge" style="--p:${ritualDone() ? 100 : 40}%"></i>
    <div class="eyebrow">Deux minutes, chaque nuit</div>
    <h2 class="display-sm">Ouvrir la séance par le regard</h2>
    <p class="muted">Trois respirations lentes, une consigne d’observation, puis une note dans votre journal de bord. Chaque nuit de rituel compte comme une veille.</p>
    <div class="nights" aria-label="Quatorze dernières nuits">${nights}</div>
    <p class="small">${v ? `${v} nuit${v > 1 ? 's' : ''} de veille d’affilée` : 'Aucune veille en cours : commencez ce soir.'}</p>
    <button class="btn primary block big-cta" id="rgo">${ritualDone() ? 'Refaire le rituel' : 'Commencer le rituel'}</button>
  </section>`;
}
function mountRitual() {
  const box = view.querySelector('#ritual');
  const prompt = OBSERVATIONS[dayIndex() % OBSERVATIONS.length];
  const quote = RITUAL_QUOTES[dayIndex() % RITUAL_QUOTES.length];
  let timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const clear = () => { timers.forEach(clearTimeout); timers = []; };
  addEventListener('hashchange', clear, { once: true });

  const breathe = () => {
    box.innerHTML = `<div class="eyebrow">Étape 1 sur 3 · respirer</div>
      <div class="breath"><div class="orb"></div><p class="breath-word">Installez-vous</p></div>
      <p class="muted small">Suivez la sphère : inspirez quand elle grandit, expirez quand elle décroît.</p>
      <button class="btn ghost small" id="skip">Passer</button>`;
    const orb = box.querySelector('.orb'), word = box.querySelector('.breath-word');
    const phases = [['Inspirez', 4000, 'grow'], ['Retenez', 2000, 'hold'], ['Expirez', 6000, 'shrink']];
    let tAt = 900;
    for (let k = 0; k < 3; k++) phases.forEach(([w, ms, cls]) => { const at = tAt; later(() => { word.textContent = w; orb.className = `orb ${cls}`; orb.style.transitionDuration = `${ms}ms`; }, at); tAt += ms; });
    later(observe, tAt + 300);
    box.querySelector('#skip').onclick = () => { clear(); observe(); };
  };
  const observe = () => {
    const SEC = 75;
    box.innerHTML = `<div class="eyebrow">Étape 2 sur 3 · observer</div>
      <div class="obs-timer"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="54" class="ring-bg"/><circle cx="60" cy="60" r="54" class="obs-arc" style="animation-duration:${SEC}s"/></svg><b id="sec">${SEC}</b></div>
      <p class="obs-prompt">${esc(prompt)}</p>
      <button class="btn primary block" id="done">J’ai observé</button>`;
    let left = SEC;
    const tick = () => { left -= 1; const el = box.querySelector('#sec'); if (el) el.textContent = Math.max(0, left); if (left > 0) later(tick, 1000); else { sound('bell'); } };
    later(tick, 1000);
    box.querySelector('#done').onclick = () => { clear(); note(); };
  };
  const note = () => {
    box.innerHTML = `<div class="eyebrow">Étape 3 sur 3 · consigner</div>
      <h2 class="display-sm">Qu’avez-vous remarqué ?</h2>
      <p class="muted small">« ${esc(prompt)} »</p>
      <textarea class="input" id="rn" rows="4" placeholder="Un détail, une surprise, une sensation…"></textarea>
      <button class="btn primary block" id="save">Consigner dans le journal de bord</button>
      <button class="btn ghost block" id="nosave">Terminer sans noter</button>`;
    const end = (text) => {
      const prev = store.get().xp;
      const first = !ritualDone();
      const r = store.getData('rituals', {});
      r[today()] = true;
      store.setData('rituals', r);
      if (text) store.addJournal({ title: `Rituel du ${new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}`, type: 'rituel', text: `${prompt}\n\n${text}` });
      if (first) store.addXp(10);
      sound('bell');
      closing(first);
      afterProgress(prev);
    };
    box.querySelector('#save').onclick = () => end(box.querySelector('#rn').value.trim());
    box.querySelector('#nosave').onclick = () => end('');
  };
  const closing = (first) => {
    const v = vigils();
    box.innerHTML = `<i class="moon huge" style="--p:100%"></i>
      <div class="eyebrow">Rituel accompli${first ? ' · +10 ✦' : ''}</div>
      <h2 class="display-sm">${v} nuit${v > 1 ? 's' : ''} de veille</h2>
      ${quoteHtml(quote)}
      <div class="master-line"><span class="sigil" aria-hidden="true"></span><p>Votre regard est ouvert. Maintenant, la leçon.</p></div>
      ${nextLesson() ? `<a class="btn primary block" href="#jouer-${nextLesson().id}">Reprendre le voyage</a>` : ''}
      <a class="btn ghost block" href="#accueil">Retour à l’Observatoire</a>`;
  };
  view.querySelector('#rgo').onclick = breathe;
}

function checkRankUp(prevXp) {
  const before = rankFor(prevXp).name, after = rankFor(store.get().xp);
  if (before !== after.name) toast(`${after.icon} Nouveau grade : ${after.name}`, 4000);
}

// Entraînement intelligent : répétition espacée sur les points faibles
function allExerciseItems() {
  const map = {};
  allLessons.forEach((l) => {
    l.quiz.forEach((q, i) => (map[`${l.id}:q${i}`] = { kind: 'ex', id: `${l.id}:q${i}`, ex: { t: 'mcq', ...q }, lesson: l.id }));
    (exercises[l.id] || []).forEach((x, i) => (map[`${l.id}:x${i}`] = { kind: 'ex', id: `${l.id}:x${i}`, ex: x, lesson: l.id }));
  });
  return map;
}
function viewRevisionIntro() {
  const st = srsStats();
  const h = hearts();
  return header('Mémoire des étoiles', '#accueil') + `
  <section class="card hero center">
    <div class="big-emoji g">✦</div>
    <h2 class="display-sm">Les étoiles pâlissent si on les oublie</h2>
    <p class="muted small">L'entraînement choisit d'abord les notions que vous risquez d'oublier, selon la répétition espacée (Cepeda et al., 2006). Se tester est plus efficace que relire (Roediger et Karpicke, 2006).</p>
    <div class="end-stats">
      <div class="es"><span>À réviser</span><b>${st.due}</b></div>
      <div class="es"><span>Maîtrisées</span><b>${st.mastered}</b></div>
      <div class="es"><span>Flammes</span><b>${h === Infinity ? '∞' : h}/${MAX_HEARTS}</b></div>
    </div>
    <button class="btn primary block big-cta" id="go">Raviver 10 étoiles</button>
    <p class="muted small">Terminer un entraînement rallume une flamme.${h !== Infinity && h < MAX_HEARTS ? ` Prochaine flamme dans ${Math.ceil(nextHeartIn() / 60000)} min.` : ''}</p>
  </section>`;
}
function mountRevision() {
  view.innerHTML = viewRevisionIntro();
  view.querySelector('#go').onclick = startPractice;
}
function startPractice() {
  const map = allExerciseItems();
  const done = allLessons.filter((l) => store.isDone(l.id)).map((l) => l.id);
  const pool = done.length ? done : allLessons.slice(0, 2).map((l) => l.id);
  const due = srsDue().filter((k) => map[k] && pool.includes(map[k].lesson));
  const rest = shuffle(Object.values(map).filter((x) => pool.includes(x.lesson) && !due.includes(x.id)));
  const items = [...due.slice(0, 10).map((k) => map[k]), ...rest].slice(0, 10);
  playSession(view, {
    title: 'Mémoire des étoiles',
    items: shuffle(items),
    onQuit: () => { location.hash = '#accueil'; },
    onFinish: ({ accuracy, maxCombo }) => {
      const prev = store.get().xp;
      const xp = 5 + Math.round(accuracy / 10);
      store.addXp(xp);
      store.recordTool('revision', accuracy);
      gainHeart(1);
      sound('done'); if (accuracy >= 80) confetti();
      view.innerHTML = endScreen({ title: 'Les étoiles brillent à nouveau', xp, accuracy, maxCombo, extra: '<p class="small">Une flamme s’est rallumée</p>',
        actions: '<button class="btn primary block" id="again">Encore 10 étoiles</button><a class="btn ghost block" href="#accueil">Retour à l’Observatoire</a>' });
      view.querySelector('#again').onclick = startPractice;
      afterProgress(prev);
    },
  });
}

// ---------- Laboratoire : chaque outil est une expérience ----------
const HYPOTHESES = {
  polls: 'Les choix « libres » sont-ils prévisibles ?',
  outs: 'Peut-on changer un raté en réussite en six secondes ?',
  journal: 'Que révèle la trace écrite de votre pratique ?',
  major: 'Les chiffres peuvent-ils devenir des images ?',
  palace: 'L’espace peut-il porter la mémoire ?',
  micro: 'Une émotion se lit-elle en un éclair ?',
  cold: 'Pourquoi chacun se reconnaît-il dans la même description ?',
  peek: 'Combien de temps faut-il pour lire un mot ?',
  calendar: 'Le temps obéit-il à l’arithmétique ?',
  square: 'Un carré peut-il cacher n’importe quel nombre ?',
  cube: 'Peut-on battre une calculatrice ?',
  stebbins: 'Un jeu mélangé peut-il garder un ordre secret ?',
  codes: 'Deux esprits peuvent-ils parler sans un mot ?',
};
function viewLabo() {
  const st = store.get().toolStats;
  return header('Le Laboratoire') + `<p class="muted intro-line">Ici, chaque outil est une expérience : une question, un protocole, des mesures. Consignez vos résultats dans le journal de bord.</p>
  <div class="grid2">${tools.map((t, i) => { const u = isLevelUnlocked(t.level); const s = st[t.id]; return `
    <a class="card tool-card exp ${u ? '' : 'disabled'}" href="${u ? `#labo-${t.id}` : '#labo'}">
      <span class="exp-no">Expérience n° ${String(i + 1).padStart(2, '0')}</span>
      <span class="tool-icon">${u ? t.icon : '·'}</span><strong>${t.name}</strong>
      <em class="hypo">${esc(HYPOTHESES[t.id] || '')}</em>
      <span class="muted small">${t.desc}</span>
      <span class="small tag">Chapitre ${CHAPTERS[t.level - 1].roman}${s ? ` · ${s.sessions} séance${s.sessions > 1 ? 's' : ''}` : ''}</span>
    </a>`; }).join('')}</div>`;
}

function mountTool(id, params) {
  const t = tools.find((x) => x.id === id);
  if (!t) { view.innerHTML = notFound(); return; }
  view.innerHTML = header(`${t.icon} ${t.name}`, '#labo') + `${HYPOTHESES[t.id] ? `<p class="hypo-line"><span class="eyebrow">Question de recherche</span>${esc(HYPOTHESES[t.id])}</p>` : ''}<div id="tool"></div>`;
  t.mount(view.querySelector('#tool'), {
    params,
    finish(score, xp = 10) {
      const prev = store.get().xp;
      const s = store.recordTool(id, score);
      if (xp > 0) { store.addXp(xp); toast(`+${xp} ✦`); afterProgress(prev); }
      return s;
    },
    stats: () => store.get().toolStats[id],
  });
}

// ---------- Archives ----------
function viewPlus() {
  const items = [
    ['#labo-journal', '✎', 'Journal de bord', 'Vos rituels, séances, représentations et idées'],
    ['#rituel', '☾', 'Rituel d’observation', 'Deux minutes pour ouvrir chaque séance'],
    ['#revision', '✦', 'Mémoire des étoiles', 'Répétition espacée de vos points faibles'],
    ['#succes', '❖', 'Reliques et sceaux', 'Vos distinctions et les sceaux des épreuves'],
    ['#sources', '⚗', 'Sources et méthode', 'Les études et ouvrages de référence utilisés'],
    ['#glossaire', '◎', 'Glossaire multilingue', 'Les termes du métier en français, anglais, allemand et espagnol'],
    ['#bibliotheque', '❦', 'Bibliothèque', 'Les ouvrages de référence du monde entier, par chapitre'],
    ['#ethique', '⚖', 'Charte éthique', 'Les règles du mentaliste responsable'],
    ['#rangs', '✧', 'Grades d’initiation', 'Les étapes de votre voyage'],
    ['#reglages', '✲', 'Réglages', 'Ambiance, sauvegarde, prologue, réinitialisation'],
  ];
  return header('Les Archives') + items.map(([h, i, t, d]) => `<a class="card module" href="${h}"><span class="mod-icon g">${i}</span><div class="mod-body"><strong>${t}</strong><div class="muted small">${d}</div></div></a>`).join('');
}

function viewGlossaire() {
  return header('Glossaire multilingue', '#plus') + `
    <input id="gsearch" class="input" type="search" placeholder="Rechercher un terme (toutes langues)…" autocomplete="off">
    <div id="glist"></div>`;
}
function mountGlossaire() {
  const list = view.querySelector('#glist');
  const render = (q = '') => {
    const n = q.trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
    const norm = (s) => s.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
    const items = glossary.filter((g) => !n || norm([g.fr, g.en, g.de, g.es, g.def].join(' ')).includes(n));
    list.innerHTML = items.map((g) => `<div class="card gloss"><strong>${esc(g.fr)}</strong>
      <div class="langs"><span>🇬🇧 ${esc(g.en)}</span><span>🇩🇪 ${esc(g.de)}</span><span>🇪🇸 ${esc(g.es)}</span></div>
      <p class="muted small">${esc(g.def)}</p></div>`).join('') || '<p class="muted">Aucun résultat.</p>';
  };
  view.querySelector('#gsearch').oninput = (e) => render(e.target.value);
  render();
}

function viewBiblio() {
  return header('Bibliothèque', '#plus') + `<p class="muted">Une sélection internationale. Les livres de magie sont la meilleure source : soutenez leurs auteurs en les achetant.</p>
  ${levels.map((lv) => { const bs = library.filter((b) => b.level === lv.n); return bs.length ? `
    <h2 class="section"><span class="lv-badge sm" style="background:${lv.color}">${CHAPTERS[lv.n - 1].roman}</span> ${esc(CHAPTERS[lv.n - 1].name)}</h2>
    ${bs.map((b) => `<div class="card book"><strong>${esc(b.title)}</strong><div class="small">${esc(b.author)}${b.year ? ` · ${b.year}` : ''} · ${b.lang}</div>
      <span class="tag small">${esc(b.theme)}</span><p class="muted small">${esc(b.note)}</p></div>`).join('')}` : ''; }).join('')}
  <h2 class="section">Clubs et associations</h2>
  ${resources.map((r) => `<div class="card book"><strong>${r.lang} ${esc(r.name)}</strong><div class="muted small">${esc(r.type)}</div></div>`).join('')}`;
}

function viewEthique() {
  return header('Charte éthique', '#plus') + `<article class="card lesson">${lessonById.m1l3.content}</article>`;
}

function viewRangs() {
  const xp = store.get().xp;
  return header('Grades d’initiation', '#plus') + `<p class="muted">Recueillez des éclats de lumière ✦ en allumant des étoiles (+${XP_LESSON}, +${XP_PERFECT} si parfait), en accomplissant le rituel, en révisant et en menant des expériences au Laboratoire.</p>` +
    ranks.map((r) => `<div class="card module ${xp >= r.xp ? '' : 'disabled'}"><span class="mod-icon g">${r.icon}</span><div class="mod-body"><strong>${r.name}</strong><div class="muted small">${r.xp} ✦</div></div>${xp >= r.xp ? '✓' : ''}</div>`).join('');
}

function viewSucces() {
  const got = store.getData('badges', {});
  const n = Object.keys(got).length;
  return header('Reliques et sceaux', '#plus') + `<p class="muted">${n}/${BADGES.length} reliques obtenues</p>
  <div class="seals-row">${CHAPTERS.map((c) => `<a href="#epreuve-${c.n}" class="seal-item" style="--c:${c.color}">${sealSvg(c, !!trialResult(c.n), 64)}<span>${esc(c.trial.seal)}</span></a>`).join('')}</div>
  <div class="badges">${BADGES.map((b) => `<div class="badge ${got[b.id] ? 'on' : ''}"><span>${got[b.id] ? b.icon : '·'}</span><strong>${b.name}</strong><em>${b.desc}</em></div>`).join('')}</div>`;
}

function viewSources() {
  const kinds = ['Étude', 'Article', 'Livre'];
  const labels = { Étude: 'Études scientifiques (revues à comité de lecture)', Article: 'Articles historiques', Livre: 'Ouvrages de référence' };
  return header('Sources et méthode', '#plus') + `
  <section class="card lesson"><h3>Comment l'application vous fait progresser</h3>
    <ul><li><strong>Leçons courtes</strong> : de petites cartes et des exercices intercalés, pour apprendre en 5 minutes.</li>
    <li><strong>Récupération active</strong> : se tester fait mieux retenir que relire (Roediger et Karpicke, 2006).</li>
    <li><strong>Répétition espacée</strong> : l'entraînement vous repose les notions juste avant que vous les oubliiez (Cepeda et al., 2006).</li>
    <li><strong>Pratique réelle</strong> : chaque leçon a une mission à faire dans la vraie vie, et le programme prévoit 6 jalons de représentation.</li></ul></section>
  ${kinds.map((k) => `<h2 class="section">${labels[k]}</h2><div class="card"><ul class="refs">${Object.values(sources).filter((x) => x.kind === k).map((x) => `<li>${esc(x.ref)}</li>`).join('')}</ul></div>`).join('')}`;
}

function viewReglages() {
  const s = store.get();
  return header('Réglages', '#plus') + `
  <section class="card">
    <h3>Lumière de la nuit</h3><p class="muted small">Combien d’éclats ✦ voulez-vous recueillir chaque jour ?</p>
    <div class="goal-pick">${[[10, 'Détente', '≈ 5 min'], [20, 'Régulier', '≈ 10 min'], [30, 'Sérieux', '≈ 15 min'], [50, 'Intense', '≈ 25 min']].map(([v, n, t]) => `<button class="choice ${dailyGoal() === v ? 'sel' : ''}" data-goal="${v}"><strong>${n}</strong><span class="small muted">${v} ✦ · ${t}</span></button>`).join('')}</div>
  </section>
  <section class="card stack-gap">
    <label class="switch"><input type="checkbox" id="ambset" ${s.settings.ambient ? 'checked' : ''}> <span>Ambiance sonore de l’Observatoire</span></label>
    <label class="switch"><input type="checkbox" id="sound" ${s.settings.sound === false ? '' : 'checked'}> <span>Cloches de réponse</span></label>
    <label class="switch"><input type="checkbox" id="zen" ${s.settings.zen ? 'checked' : ''}> <span>Mode contemplatif : flammes illimitées</span></label>
    <label class="switch"><input type="checkbox" id="unlock" ${s.settings.unlockAll ? 'checked' : ''}> <span>Tout dévoiler (pour les pratiquants déjà expérimentés)</span></label>
  </section>
  <section class="card"><h3>Le prologue</h3><p class="muted small">Revoir l’arrivée à l’Observatoire.</p><button class="btn ghost" id="prolog">Revoir le prologue</button></section>
  <section class="card">
    <h3>Sauvegarde</h3>
    <p class="muted small">Votre progression est enregistrée uniquement sur cet appareil. Exportez-la pour la transférer.</p>
    <button class="btn ghost" id="exp">⬇️ Exporter</button>
    <label class="btn ghost">⬆️ Importer<input type="file" id="imp" accept="application/json" hidden></label>
  </section>
  <section class="card"><h3>Zone dangereuse</h3><button class="btn danger" id="reset">Réinitialiser toute la progression</button></section>
  <p class="muted small center">Mentaliste · application d'apprentissage. Le mentalisme est un art du spectacle : aucune technique enseignée ici ne relève du surnaturel.</p>`;
}
function mountReglages() {
  view.querySelectorAll('[data-goal]').forEach((b) => (b.onclick = () => { store.setSetting('dailyGoal', Number(b.dataset.goal)); toast('Lumière de la nuit mise à jour'); route(); }));
  view.querySelector('#ambset').onchange = (e) => setAmbient(e.target.checked);
  view.querySelector('#prolog').onclick = () => showPrologue();
  view.querySelector('#sound').onchange = (e) => { store.setSetting('sound', e.target.checked); if (e.target.checked) sound('ok'); };
  view.querySelector('#zen').onchange = (e) => { store.setSetting('zen', e.target.checked); toast(e.target.checked ? 'Mode contemplatif activé' : 'Flammes réactivées'); };
  view.querySelector('#unlock').onchange = (e) => { store.setSetting('unlockAll', e.target.checked); toast(e.target.checked ? 'Tout le ciel est dévoilé' : 'Progression normale'); };
  view.querySelector('#exp').onclick = () => {
    const blob = new Blob([store.export()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `mentaliste-sauvegarde-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };
  view.querySelector('#imp').onchange = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    try { store.import(await f.text()); toast('Progression importée'); route(); } catch { toast('Fichier invalide'); }
  };
  const r = view.querySelector('#reset');
  r.onclick = () => {
    if (r.dataset.confirm) { store.reset(); toast('Progression réinitialisée'); location.hash = '#accueil'; return; }
    r.dataset.confirm = '1';
    r.textContent = 'Appuyez à nouveau pour confirmer';
  };
}

function notFound() { return header('Introuvable', '#accueil') + '<p class="card">Cette page n’existe pas.</p>'; }

// ---------- Routeur ----------
function route() {
  // Routes simples (#parcours, #lecon-m1l1) compatibles avec l'hébergement en artefact ; anciens liens #/x/y acceptés
  const raw = location.hash.replace(/^#\/?/, '').split('?')[0];
  const params = {};
  let [a, ...rest] = raw.split(/[-/]/).filter(Boolean);
  let b = rest.join('-') || undefined;
  if (a === 'accueil') a = undefined;
  document.querySelectorAll('.tabbar a').forEach((t) => t.classList.toggle('active', t.dataset.tab === (a || 'home') || (t.dataset.tab === 'parcours' && ['module', 'lecon', 'quiz', 'jouer', 'epreuve'].includes(a)) || (t.dataset.tab === 'home' && a === 'rituel') || (t.dataset.tab === 'programme' && a === 'semaine') || (t.dataset.tab === 'plus' && ['glossaire', 'bibliotheque', 'ethique', 'reglages', 'rangs', 'revision', 'succes', 'sources'].includes(a))));
  window.scrollTo(0, 0);
  document.body.classList.remove('playing');
  switch (a) {
    case undefined: view.innerHTML = viewHome(); break;
    case 'parcours': view.innerHTML = viewParcours(); focusSky(b); break;
    case 'epreuve': view.innerHTML = viewTrial(Number(b)); mountTrial(Number(b)); break;
    case 'rituel': view.innerHTML = viewRitual(); mountRitual(); break;
    case 'programme': view.innerHTML = viewProgramme(); mountProgramme(); break;
    case 'semaine': view.innerHTML = viewWeek(Number(b)); mountWeek(Number(b)); break;
    case 'module': view.innerHTML = viewModule(b); break;
    case 'lecon': view.innerHTML = viewLesson(b); mountLesson(b); break;
    case 'quiz':
    case 'jouer': mountPlay(b); break;
    case 'revision': mountRevision(); break;
    case 'succes': view.innerHTML = viewSucces(); break;
    case 'sources': view.innerHTML = viewSources(); break;
    case 'labo': if (b) { const t = tools.find((x) => x.id === b); if (t && !isLevelUnlocked(t.level)) { view.innerHTML = viewLabo(); toast('Outil encore verrouillé'); } else mountTool(b, params); } else view.innerHTML = viewLabo(); break;
    case 'plus': view.innerHTML = viewPlus(); break;
    case 'glossaire': view.innerHTML = viewGlossaire(); mountGlossaire(); break;
    case 'bibliotheque': view.innerHTML = viewBiblio(); break;
    case 'ethique': view.innerHTML = viewEthique(); break;
    case 'rangs': view.innerHTML = viewRangs(); break;
    case 'reglages': view.innerHTML = viewReglages(); mountReglages(); break;
    default: view.innerHTML = notFound();
  }
  view.classList.remove('enter');
  void view.offsetWidth;
  view.classList.add('enter');
  mistTransition();
  view.focus({ preventScroll: true });
  ambient.setChapter(routeChapter(a, b));
}

// Le chapitre courant donne la tonalité de l'ambiance sonore
function routeChapter(a, b) {
  if ((a === 'lecon' || a === 'jouer') && lessonById[b]) return chapterOf(lessonById[b].module).n;
  if (a === 'module' && moduleById[b]) return chapterOf(moduleById[b]).n;
  if ((a === 'epreuve' || a === 'parcours') && Number(b) >= 1 && Number(b) <= 5) return Number(b);
  const nl = nextLesson();
  return nl ? chapterOf(nl.module).n : 5;
}

// Sur la carte du ciel, amène la vue au chapitre demandé ou à la prochaine étoile
function focusSky(n) {
  requestAnimationFrame(() => {
    const el = n ? view.querySelector(`#ch-${n}`) : view.querySelector('.star.current');
    if (el) el.scrollIntoView({ block: n ? 'start' : 'center' });
  });
}

// ---------- Ambiance sonore ----------
const ambBtn = document.getElementById('amb');
function syncAmbBtn() {
  if (!ambBtn) return;
  ambBtn.setAttribute('aria-pressed', String(ambient.on));
  ambBtn.title = ambient.on ? 'Couper l’ambiance sonore' : 'Activer l’ambiance sonore';
}
function setAmbient(v) {
  store.setSetting('ambient', v);
  if (v) ambient.start(); else ambient.stop();
  syncAmbBtn();
}
if (ambBtn) ambBtn.onclick = () => setAmbient(!ambient.on);
// Les navigateurs exigent un geste de l'utilisateur avant de jouer du son
if (store.get().settings.ambient) {
  const kick = () => { if (store.get().settings.ambient && !ambient.on) { ambient.start(); syncAmbBtn(); } };
  addEventListener('pointerdown', kick, { once: true });
  addEventListener('keydown', kick, { once: true });
}

// ---------- Prologue (première visite) ----------
function showPrologue() {
  const el = document.createElement('div');
  el.className = 'prologue';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', 'Prologue');
  el.innerHTML = `<div class="pro-inner"><span class="sigil xl" aria-hidden="true"></span>
    <div class="pro-lines">${PROLOGUE.map((t, i) => `<p style="--d:${i * 2.4 + 0.6}s">${esc(t)}</p>`).join('')}</div>
    <div class="pro-actions" style="--d:${PROLOGUE.length * 2.4 + 0.8}s">
      <button class="btn primary block" data-amb="1">Entrer avec l’ambiance sonore</button>
      <button class="btn ghost block" data-amb="0">Entrer en silence</button></div>
    <button class="pro-skip" aria-label="Passer le prologue">Passer ›</button></div>`;
  document.body.appendChild(el);
  const close = (amb) => {
    store.setData('prologueSeen', true);
    if (amb != null) setAmbient(amb);
    el.classList.add('out');
    setTimeout(() => el.remove(), 900);
  };
  el.querySelectorAll('[data-amb]').forEach((b) => (b.onclick = () => close(b.dataset.amb === '1')));
  el.querySelector('.pro-skip').onclick = () => { if (el.classList.contains('all')) close(null); else el.classList.add('all'); };
}

window.addEventListener('hashchange', route);
// Badges de niveau de preuve : un toucher explique le badge
const EV_HELP = {
  'ev-s': 'Prouvé : établi par plusieurs études publiées.',
  'ev-d': 'Discuté : des études existent, mais les chercheurs ne sont pas d’accord.',
  'ev-p': 'Savoir de praticien : transmis par le métier, jamais vraiment testé.',
  'ev-m': 'Mythe : contredit par les études.',
};
document.addEventListener('click', (e) => {
  const b = e.target.closest('.ev');
  if (!b) return;
  const k = Object.keys(EV_HELP).find((c) => b.classList.contains(c));
  if (k) toast(EV_HELP[k], 3200);
});
initSky();
initSpotlight();
initReadProgress();
route();
syncAmbBtn();
if (!store.getData('prologueSeen', false)) showPrologue();

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
