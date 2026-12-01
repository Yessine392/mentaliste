// L'Atelier des méthodes : apprendre chaque tour au geste près, en trois épreuves
// ★ Ordonner les étapes · ★★ Points critiques · ★★★ Répétition chronométrée avec auto-contrôle
import { esc, shuffle } from '../util.js';
import { store } from '../store.js';
import { methods, methodById } from '../data/methods.js';
import { questTick } from '../quests.js';
import { sound } from '../game.js';
import { confetti } from '../fx.js';

const mastery = () => store.getData('mastery', {});
const starsOf = (id) => mastery()[id]?.stars || [false, false, false];
const starCount = (id) => starsOf(id).filter(Boolean).length;
const starsHtml = (id) => `<span class="stars" aria-label="${starCount(id)} étoile(s) sur 3">${starsOf(id).map((s) => `<i class="${s ? 'on' : ''}">★</i>`).join('')}</span>`;
function award(id, k, extra = {}) {
  const all = mastery();
  const m = all[id] || { stars: [false, false, false] };
  const first = !m.stars[k];
  m.stars[k] = true;
  Object.assign(m, extra);
  all[id] = m;
  store.setData('mastery', all);
  return first;
}
export const masteryCount = () => Object.values(mastery()).reduce((a, m) => a + m.stars.filter(Boolean).length, 0);
export { starsHtml as methodStars };

const dots = (n) => `<span class="diff" title="Difficulté ${n}/3">${[1, 2, 3].map((k) => `<i class="${k <= n ? 'on' : ''}"></i>`).join('')}</span>`;
const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;

export const atelierTool = {
  id: 'atelier', name: 'Atelier des méthodes', icon: '🛠️', level: 1,
  desc: 'Chaque tour au geste près : ordonner, comprendre, répéter',
  mount(el, ctx) {
    const list = () => {
      const total = methods.length * 3;
      el.innerHTML = `<section class="card hero atelier-hero"><div class="row between"><div><strong class="big-num">${masteryCount()}<small>/${total}</small></strong><div class="muted small">étoiles de maîtrise</div></div><span class="tool-icon">🛠️</span></div>
        <p class="small">Chaque méthode se maîtrise en trois épreuves : <b>★ l'ordre</b> des étapes, <b>★★ les points critiques</b>, puis <b>★★★ la répétition</b> chronométrée, accessoires en main.</p></section>
        <div class="method-list">${methods.map((m) => `<button class="card method-card ${starCount(m.id) === 3 ? 'mastered' : ''}" data-m="${m.id}">
          <span class="m-icon">${m.icon}</span><div class="m-body"><strong>${esc(m.name)}</strong><span class="muted small">${esc(m.family)} · ${m.steps.length} étapes</span></div>
          <div class="m-side">${starsHtml(m.id)}${dots(m.difficulty)}</div></button>`).join('')}</div>`;
      el.querySelectorAll('[data-m]').forEach((b) => (b.onclick = () => detail(b.dataset.m)));
    };

    const detail = (id) => {
      const m = methodById[id];
      const st = starsOf(id);
      const best = mastery()[id]?.best;
      el.innerHTML = `<button class="btn ghost small" id="bk">← Toutes les méthodes</button>
        <section class="card hero"><div class="row between"><span class="m-icon xl">${m.icon}</span>${starsHtml(id)}</div>
          <h2>${esc(m.name)}</h2><div class="muted small">${esc(m.family)} · difficulté ${dots(m.difficulty)}</div>
          <p><strong>Ce que voit le public :</strong> ${esc(m.effect)}</p></section>
        <section class="card"><h3>🎒 Préparation</h3><ul class="setup">${m.setup.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></section>
        <details class="card"><summary>🔍 La méthode complète (${m.steps.length} étapes)</summary>
          <ol class="steps-full">${m.steps.map((s) => `<li><strong>${esc(s.do)}</strong><div class="key">🎯 ${esc(s.key)}</div><div class="err">⚠️ ${esc(s.err)}</div></li>`).join('')}</ol></details>
        <h2 class="section">Les trois épreuves</h2>
        <div class="trials">
          <button class="card trial ${st[0] ? 'won' : ''}" data-t="0"><b>★</b><strong>L'ordre</strong><span class="muted small">Remettre les étapes dans l'ordre exact</span></button>
          <button class="card trial ${st[1] ? 'won' : ''}" data-t="1"><b>★★</b><strong>Points critiques</strong><span class="muted small">Savoir pourquoi chaque geste compte</span></button>
          <button class="card trial ${st[2] ? 'won' : ''}" data-t="2"><b>★★★</b><strong>Répétition</strong><span class="muted small">Accessoires en main, chronométré${best ? ` · record ${fmt(best)}` : ''}</span></button>
        </div>
        ${m.lesson ? `<a class="btn ghost block" href="#lecon-${m.lesson}">📖 Revoir la leçon liée</a>` : ''}`;
      el.querySelector('#bk').onclick = list;
      el.querySelectorAll('[data-t]').forEach((b) => (b.onclick = () => [orderTrial, keyTrial, runTrial][Number(b.dataset.t)](m)));
    };

    const win = (m, k, label, extra) => {
      const first = award(m.id, k, extra);
      sound('done');
      confetti(first ? 90 : 40);
      questTick('atelier');
      ctx.finish(100, first ? 15 + k * 10 : 5);
      el.innerHTML = `<section class="card result center"><div class="big">${'★'.repeat(k + 1)}</div><h2>${esc(label)}</h2>
        <p class="muted">${first ? `Nouvelle étoile de maîtrise pour « ${esc(m.name)} ».` : 'Épreuve réussie à nouveau : la répétition grave le geste.'}</p>
        ${starsHtml(m.id)}
        <button class="btn primary block" id="nx">${k < 2 ? 'Épreuve suivante' : 'Retour à la méthode'}</button>
        <button class="btn ghost block" id="bk">Toutes les méthodes</button></section>`;
      el.querySelector('#nx').onclick = () => (k < 2 ? [orderTrial, keyTrial, runTrial][k + 1](m) : detail(m.id));
      el.querySelector('#bk').onclick = list;
    };
    const fail = (m, k, msg) => {
      sound('ko');
      el.innerHTML = `<section class="card result center"><div class="big">🔁</div><h2>Presque</h2><p class="muted">${msg}</p>
        <button class="btn primary block" id="re">Réessayer</button><button class="btn ghost block" id="bk">Revoir la méthode</button></section>`;
      el.querySelector('#re').onclick = () => [orderTrial, keyTrial, runTrial][k](m);
      el.querySelector('#bk').onclick = () => detail(m.id);
    };

    // ★ Remettre les étapes dans l'ordre
    const orderTrial = (m) => {
      const order = shuffle(m.steps.map((_, i) => i));
      const picked = [];
      const render = () => {
        el.innerHTML = `<section class="card"><div class="ex-kind">★ L'ordre · ${esc(m.name)}</div><h3>Touchez les étapes dans l'ordre où vous les faites</h3>
          <ol class="answer-steps">${picked.map((i) => `<li>${esc(m.steps[i].do)}</li>`).join('')}</ol>
          <div class="bank col">${order.filter((i) => !picked.includes(i)).map((i) => `<button class="chip step" data-i="${i}">${esc(m.steps[i].do)}</button>`).join('')}</div>
          ${picked.length ? '<button class="btn ghost small" id="undo">↩ Annuler la dernière</button>' : ''}</section>`;
        el.querySelectorAll('[data-i]').forEach((b) => (b.onclick = () => {
          picked.push(Number(b.dataset.i));
          sound('tap');
          if (picked.length === m.steps.length) {
            const ok = picked.every((v, k) => v === k);
            return ok ? win(m, 0, 'Ordre parfait') : fail(m, 0, `La bonne séquence est dans « La méthode complète ». Lisez-la une fois, puis recommencez de mémoire.`);
          }
          render();
        }));
        const u = el.querySelector('#undo');
        if (u) u.onclick = () => { picked.pop(); render(); };
      };
      render();
    };

    // ★★ Points critiques : retrouver le détail qui fait marcher chaque étape
    const keyTrial = (m) => {
      const qs = shuffle(m.steps.map((s, i) => i)).slice(0, Math.min(4, m.steps.length));
      let qi = 0, good = 0;
      const ask = () => {
        if (qi >= qs.length) return good >= qs.length - 1 ? win(m, 1, `${good}/${qs.length} points critiques`) : fail(m, 1, `${good}/${qs.length}. Il faut au plus une erreur. Relisez les 🎯 de la méthode.`);
        const s = m.steps[qs[qi]];
        const askErr = Math.random() < 0.4;
        const right = askErr ? s.err : s.key;
        const pool = m.steps.filter((x) => x !== s).map((x) => (askErr ? x.err : x.key));
        const opts = shuffle([right, ...shuffle(pool).slice(0, 2)]);
        el.innerHTML = `<section class="card"><div class="ex-kind">★★ Points critiques · ${qi + 1}/${qs.length}</div>
          <p class="step-quote">${esc(s.do)}</p>
          <h3>${askErr ? 'Quelle erreur guette cette étape ?' : 'Quel est le point critique de cette étape ?'}</h3>
          <div class="options">${opts.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join('')}</div>
          <p class="small" id="why"></p></section>`;
        el.querySelectorAll('.opt').forEach((b) => (b.onclick = () => {
          const ok = opts[Number(b.dataset.k)] === right;
          if (ok) good++;
          sound(ok ? 'ok' : 'ko');
          el.querySelectorAll('.opt').forEach((x) => { x.disabled = true; if (opts[Number(x.dataset.k)] === right) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
          el.querySelector('#why').innerHTML = ok ? '✅ Exact.' : `❌ ${askErr ? 'L’erreur à éviter' : 'Le point critique'} : ${esc(right)}`;
          setTimeout(() => { qi++; ask(); }, ok ? 900 : 2200);
        }));
      };
      ask();
    };

    // ★★★ Répétition : jouer le tour en vrai, étape par étape, puis s'auto-contrôler
    const runTrial = (m) => {
      el.innerHTML = `<section class="card center"><div class="ex-kind">★★★ Répétition · ${esc(m.name)}</div>
        <p>Prenez vos accessoires : ${m.setup.map(esc).join(' · ')}.</p>
        <p class="muted small">Jouez le tour en vrai, à voix haute, devant un miroir ou une caméra. Touchez « Fait » à la fin de chaque étape. Le chrono tourne.</p>
        <button class="btn primary block big-cta" id="go">Je suis prêt</button></section>`;
      el.querySelector('#go').onclick = () => {
        const t0 = performance.now();
        let i = 0;
        let tick;
        const step = () => {
          clearInterval(tick);
          if (i >= m.steps.length) return check((performance.now() - t0) / 1000);
          const s = m.steps[i];
          el.innerHTML = `<section class="card run"><div class="row between"><div class="ex-kind">Étape ${i + 1}/${m.steps.length}</div><b class="chrono" id="ch">0:00</b></div>
            <div class="p-bar"><span style="width:${(i / m.steps.length) * 100}%"></span></div>
            <h2 class="run-do">${esc(s.do)}</h2><div class="key">🎯 ${esc(s.key)}</div>
            <button class="btn primary block big-cta" id="ok">Fait ✓</button></section>`;
          const ch = el.querySelector('#ch');
          tick = setInterval(() => { if (!ch.isConnected) return clearInterval(tick); ch.textContent = fmt((performance.now() - t0) / 1000); }, 250);
          el.querySelector('#ok').onclick = () => { sound('tap'); i++; step(); };
        };
        step();
      };
      const check = (secs) => {
        el.innerHTML = `<section class="card"><div class="ex-kind">Auto-contrôle · ${fmt(secs)}</div><h3>Soyez honnête : avez-vous évité chaque piège ?</h3>
          <div class="checks">${m.steps.map((s, k) => `<label class="check"><input type="checkbox" data-c="${k}"><span>${esc(s.err.replace(/ :.*$/, '').replace(/\.$/, ''))}… évité</span></label>`).join('')}</div>
          <button class="btn primary block" id="val">Valider la répétition</button></section>`;
        el.querySelector('#val').onclick = () => {
          const n = [...el.querySelectorAll('[data-c]')].filter((x) => x.checked).length;
          if (n < m.steps.length) return fail(m, 2, `${n}/${m.steps.length} pièges évités. Refaites la répétition en vous concentrant sur ceux que vous n'avez pas cochés.`);
          const best = mastery()[m.id]?.best;
          win(m, 2, best && secs < best ? `Nouveau record : ${fmt(secs)}` : `Répétition propre en ${fmt(secs)}`, { best: best ? Math.min(best, secs) : secs, reps: (mastery()[m.id]?.reps || 0) + 1 });
        };
      };
    };

    let open = null;
    try { open = sessionStorage.getItem('atelierOpen'); sessionStorage.removeItem('atelierOpen'); } catch { /* indisponible */ }
    if (open && methodById[open]) detail(open); else list();
  },
};
