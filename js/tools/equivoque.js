import { esc, shuffle, pick } from '../util.js';
import { sound } from '../game.js';
import { haptic } from '../fx.js';
import { questEvent } from '../quests.js';

// ---------- Simulateur d'équivoque : le spectateur agit au hasard, vous devez répondre la bonne phrase en 4 secondes ----------
const OBJ = [{ k: 'cle', n: 'la clé', i: '🔑' }, { k: 'piece', n: 'la pièce', i: '🪙' }, { k: 'bague', n: 'la bague', i: '💍' }];
const LINES = {
  ecarte: '« On écarte ces deux-là. Il reste celui-ci. »',
  donne: '« Prenez-les dans vos mains. Donnez-m’en un. »',
  garde: '« Gardez ces deux-là. »',
  recevez: '« Vous m’avez donné celui-ci. »',
  gardez: '« Vous gardez celui-ci. »',
  refaire: '« Hmm… on recommence ? »',
  eliminez: '« Celui-ci est éliminé. »',
};
const SECONDS = 4;

export const equivoqueTool = {
  id: 'equivoque', name: 'Simulateur d’équivoque', icon: '🔀', level: 1,
  desc: 'Répondre sans hésiter, quel que soit le choix du spectateur',
  mount(el, ctx) {
    let tick;
    const home = () => {
      clearInterval(tick);
      const s = ctx.stats();
      el.innerHTML = `<section class="card"><p>Votre prédiction est sous le verre. Le spectateur touche et donne des objets <strong>au hasard</strong>. Vous avez <strong>${SECONDS} secondes</strong> pour dire la phrase qui mène à votre objet, comme si tout était prévu.</p>
        <p class="muted small">C'est l'hésitation qui trahit l'équivoque. Ce simulateur la fait disparaître.</p>
        <button class="btn primary block" id="go">Commencer (8 spectateurs)</button>
        ${s?.best != null ? `<p class="muted small">Meilleur score : ${s.best} %</p>` : ''}
        <p class="small"><a href="#atelier-r-equivoque">Voir la routine complète geste par geste →</a></p></section>`;
      el.querySelector('#go').onclick = play;
    };
    const play = () => {
      let round = 0, good = 0, total = 0, fast = 0;
      const nextRound = () => {
        if (round >= 8) return end();
        round++;
        const target = pick(OBJ);
        const touched = shuffle(OBJ).slice(0, 2);
        decide({ target, touched, stage: 1 });
      };
      const decide = ({ target, touched, stage, given }) => {
        clearInterval(tick);
        let situation, right, wrong;
        if (stage === 1) {
          situation = `Il touche ${touched.map((o) => `${o.i} ${o.n}`).join(' et ')}.`;
          right = touched.some((o) => o.k === target.k) ? 'donne' : 'ecarte';
          wrong = right === 'donne' ? ['ecarte', 'garde'] : ['donne', 'eliminez'];
        } else {
          situation = `Il vous donne ${given.i} ${given.n}.`;
          right = given.k === target.k ? 'recevez' : 'gardez';
          wrong = [right === 'recevez' ? 'gardez' : 'recevez', 'refaire'];
        }
        const opts = shuffle([right, ...wrong]);
        el.innerHTML = `<section class="card eq-card"><div class="row between"><span class="muted small">Spectateur ${round}/8</span><span class="tag">Prédiction : ${target.i} ${esc(target.n)}</span></div>
          <div class="eq-table">${OBJ.map((o) => `<span class="eq-obj ${touched.some((t) => t.k === o.k) ? 'touched' : ''} ${given && given.k === o.k ? 'given' : ''}">${o.i}</span>`).join('')}</div>
          <div class="outs-timer"><span></span></div>
          <h3>${esc(situation)}</h3>
          <div class="options">${opts.map((o) => `<button class="opt" data-k="${o}">${esc(LINES[o])}</button>`).join('')}</div>
          <p class="muted small" id="why"></p></section>`;
        const bar = el.querySelector('.outs-timer span');
        const t0 = Date.now();
        tick = setInterval(() => {
          const p = Math.min(1, (Date.now() - t0) / (SECONDS * 1000));
          bar.style.width = `${(1 - p) * 100}%`;
          if (p >= 1) answer(null);
        }, 50);
        const answer = (k) => {
          clearInterval(tick);
          total++;
          const ok = k === right;
          const quick = Date.now() - t0 < 2000;
          if (ok) { good++; if (quick) fast++; sound('ok'); haptic(); questEvent('equivoque'); } else { sound('ko'); haptic('ko'); }
          el.querySelectorAll('.opt').forEach((b) => { b.disabled = true; if (b.dataset.k === right) b.classList.add('right'); else if (b.dataset.k === k) b.classList.add('wrong'); });
          el.querySelector('#why').innerHTML = ok ? (quick ? '⚡ Sans hésiter. Parfait.' : 'Juste, mais visez moins de 2 secondes.') : (k == null ? '⏱️ Trop tard : le public a vu l’hésitation.' : 'Ce chemin ne mène pas à votre objet.');
          setTimeout(() => {
            if (ok && stage === 1 && right === 'donne') decide({ target, touched, stage: 2, given: pick(touched) });
            else nextRound();
          }, ok ? 900 : 1700);
        };
        el.querySelectorAll('.opt').forEach((b) => (b.onclick = () => answer(b.dataset.k)));
      };
      const end = () => {
        clearInterval(tick);
        const score = Math.round((good / Math.max(1, total)) * 100);
        ctx.finish(score, 4 + good);
        el.innerHTML = `<section class="card result center"><div class="big">🔀</div><h2>${good}/${total} · ${score} %</h2>
          <p class="muted">${fast} réponse${fast > 1 ? 's' : ''} en moins de 2 secondes. ${score === 100 && fast === total ? 'Réflexe parfait : vous êtes prêt à le jouer.' : 'Rejouez jusqu’à 100 %, toutes en moins de 2 secondes.'}</p>
          <button class="btn primary block" id="again">Rejouer</button><button class="btn ghost block" id="bk">Menu</button></section>`;
        el.querySelector('#again').onclick = play;
        el.querySelector('#bk').onclick = home;
      };
      nextRound();
    };
    home();
  },
};
