// Expériences interactives de neurosciences, vécues dans la leçon (avant l'explication, pour être « naïf »)
import { esc, shuffle } from './util.js';
import { sound } from './game.js';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Cécité d'inattention (d'après Most et al., 2001) ----------
// Compter les rebonds des disques blancs ; une croix rouge traverse l'écran.
function inattention(body, done) {
  body.innerHTML = `<div class="ex-kind">🔬 Expérience · avant de lire</div>
    <h2 class="ex-q">Comptez combien de fois les disques <span class="w-dot"></span> <strong>blancs</strong> touchent un bord.</h2>
    <p class="muted small">Ignorez les disques noirs. L'animation dure 12 secondes. Concentrez-vous !</p>
    <div class="demo-stage"><canvas width="640" height="400" aria-label="Animation de disques"></canvas><button class="btn primary demo-go">▶ Lancer</button></div>
    <div class="demo-after"></div>`;
  const cv = body.querySelector('canvas'), ctx = cv.getContext('2d');
  const W = cv.width, H = cv.height, R = 18;
  const mk = (c) => ({ c, x: R + Math.random() * (W - 2 * R), y: R + Math.random() * (H - 2 * R), vx: (Math.random() < 0.5 ? -1 : 1) * (2.2 + Math.random() * 1.6), vy: (Math.random() < 0.5 ? -1 : 1) * (2.2 + Math.random() * 1.6) });
  const balls = [...Array(4)].map(() => mk('#f8f6ff')).concat([...Array(4)].map(() => mk('#0b0816')));
  let bounces = 0, raf, t0, showCross = true;
  const cross = { x: W + 30, y: H / 2 };
  const draw = (highlight = false) => {
    ctx.fillStyle = '#6b6680'; ctx.fillRect(0, 0, W, H);
    if (showCross && cross.x < W + 30 && cross.x > -30) {
      ctx.save(); ctx.translate(cross.x, cross.y); ctx.fillStyle = '#ef233c';
      ctx.fillRect(-20, -6, 40, 12); ctx.fillRect(-6, -20, 12, 40);
      if (highlight) { ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 34, 0, Math.PI * 2); ctx.stroke(); }
      ctx.restore();
    }
    balls.forEach((b) => { ctx.beginPath(); ctx.arc(b.x, b.y, R, 0, Math.PI * 2); ctx.fillStyle = b.c; ctx.fill(); });
  };
  draw();
  const step = (ts) => {
    if (!t0) t0 = ts;
    const t = (ts - t0) / 1000;
    balls.forEach((b) => {
      b.x += b.vx; b.y += b.vy;
      let hit = false;
      if (b.x < R) { b.x = R; b.vx *= -1; hit = true; }
      if (b.x > W - R) { b.x = W - R; b.vx *= -1; hit = true; }
      if (b.y < R) { b.y = R; b.vy *= -1; hit = true; }
      if (b.y > H - R) { b.y = H - R; b.vy *= -1; hit = true; }
      if (hit && b.c !== '#0b0816') bounces++;
    });
    // La croix traverse lentement entre 3 s et 9 s
    if (t > 3 && t < 9) cross.x = W + 30 - ((t - 3) / 6) * (W + 60);
    draw();
    if (t < 12) raf = requestAnimationFrame(step); else ask();
  };
  body.querySelector('.demo-go').onclick = (e) => { e.target.remove(); sound('tap'); raf = requestAnimationFrame(step); };
  const after = body.querySelector('.demo-after');
  const ask = () => {
    cancelAnimationFrame(raf);
    after.innerHTML = `<label class="field">Combien de rebonds avez-vous comptés ?<input class="input big-input" type="number" inputmode="numeric" id="cnt"></label>
      <p class="ex-q small-q">Et avez-vous remarqué quelque chose d'inhabituel ?</p>
      <div class="tf"><button class="choice big" data-v="1">Oui</button><button class="choice big" data-v="0">Non, rien</button></div>`;
    after.querySelectorAll('.choice').forEach((b) => (b.onclick = () => reveal(b.dataset.v === '1')));
  };
  const reveal = (saw) => {
    const n = Number(after.querySelector('#cnt').value);
    showCross = true; cross.x = W / 2; draw(true);
    after.innerHTML = `<div class="demo-reveal">
      <p><strong>Il y avait ${bounces} rebonds</strong>${n ? ` (vous : ${n})` : ''}.</p>
      <p>Et pendant 6 secondes, <strong>une croix rouge</strong> a traversé tout l'écran, en plein milieu. ${saw ? "Vous l'avez vue : bravo, mais notez qu'il a fallu une vraie partie de votre attention." : "Vous ne l'avez pas vue : c'est la <strong>cécité d'inattention</strong>. Votre cerveau a filtré tout ce qui n'était pas « blanc et rebondissant »."}</p>
      <p class="muted small">Dans l'étude originale, une grande partie des participants ne voient pas la croix, surtout quand elle ressemble aux objets ignorés (Most et al., 2001).</p></div>`;
    sound('done');
    done();
  };
}

// ---------- Cécité au changement (paradigme du « flicker », Rensink et al., 1997) ----------
const SCENE_ITEMS = {
  lamp: (on) => `<g><rect x="60" y="220" width="40" height="8" rx="3" fill="#2b2540"/><rect x="76" y="140" width="8" height="82" fill="#3a3355"/><path d="M50 145 L110 145 L96 105 L64 105 Z" fill="${on ? '#fbbf24' : '#fbbf24'}"/></g>`,
  window: (bars) => `<g><rect x="150" y="40" width="150" height="110" rx="6" fill="#7cc4f0" stroke="#e9e3ff" stroke-width="6"/>${bars ? '<line x1="225" y1="40" x2="225" y2="150" stroke="#e9e3ff" stroke-width="6"/>' : ''}<line x1="150" y1="95" x2="300" y2="95" stroke="#e9e3ff" stroke-width="6"/><circle cx="270" cy="70" r="12" fill="#fde68a"/></g>`,
  frame: () => `<g><rect x="340" y="50" width="90" height="70" rx="4" fill="#c4b5fd" stroke="#8b5cf6" stroke-width="5"/><path d="M350 110 L375 80 L395 100 L410 85 L425 110 Z" fill="#4c1d95"/></g>`,
  plant: (big) => `<g><rect x="470" y="190" width="50" height="40" rx="6" fill="#b45309"/><path d="M495 190 C470 150 480 120 495 100 C510 120 520 150 495 190" fill="#16a34a"/>${big ? '<path d="M495 190 C455 170 450 140 460 125 C480 140 490 165 495 190" fill="#22c55e"/><path d="M495 190 C535 170 540 140 530 125 C510 140 500 165 495 190" fill="#22c55e"/>' : ''}</g>`,
  books: () => `<g><rect x="170" y="200" width="22" height="30" fill="#f472b6"/><rect x="194" y="196" width="18" height="34" fill="#22d3ee"/><rect x="214" y="204" width="26" height="26" fill="#a78bfa"/><rect x="242" y="198" width="16" height="32" fill="#34d399"/></g>`,
  clock: (h) => `<g><circle cx="590" cy="80" r="32" fill="#f8f6ff" stroke="#3a3355" stroke-width="5"/><line x1="590" y1="80" x2="590" y2="58" stroke="#14101f" stroke-width="4" stroke-linecap="round"/><line x1="590" y1="80" x2="${h ? 606 : 574}" y2="${h ? 90 : 90}" stroke="#14101f" stroke-width="4" stroke-linecap="round"/></g>`,
  rug: (c) => `<ellipse cx="320" cy="262" rx="150" ry="16" fill="${c}"/>`,
};
const CHANGES = [
  { id: 'window', label: 'Le montant vertical de la fenêtre', a: { window: true }, b: { window: false } },
  { id: 'plant', label: 'Les feuilles de la plante', a: { plant: true }, b: { plant: false } },
  { id: 'clock', label: 'L’aiguille de l’horloge', a: { clock: true }, b: { clock: false } },
  { id: 'rug', label: 'La couleur du tapis', a: { rug: '#be185d' }, b: { rug: '#0e7490' } },
];
function scene(state) {
  return `<svg viewBox="0 0 660 290" class="flicker-svg" role="img" aria-label="Une pièce">
    <rect width="660" height="290" fill="#2a2342"/><rect y="232" width="660" height="58" fill="#3b2f5c"/><rect x="150" y="230" width="140" height="6" fill="#5b4a85"/>
    ${SCENE_ITEMS.rug(state.rug)}${SCENE_ITEMS.window(state.window)}${SCENE_ITEMS.frame()}${SCENE_ITEMS.lamp(true)}${SCENE_ITEMS.books()}${SCENE_ITEMS.plant(state.plant)}${SCENE_ITEMS.clock(state.clock)}</svg>`;
}
function flicker(body, done) {
  const ch = CHANGES[Math.floor(Math.random() * CHANGES.length)];
  const base = { window: true, plant: true, clock: true, rug: '#be185d' };
  const A = { ...base, ...ch.a }, B = { ...base, ...ch.b };
  body.innerHTML = `<div class="ex-kind">🔬 Expérience · avant de lire</div>
    <h2 class="ex-q">Deux images alternent. Un élément <strong>important</strong> change. Trouvez-le !</h2>
    <p class="muted small">Touchez « Trouvé ! » dès que vous le voyez. Le chronomètre tourne.</p>
    <div class="demo-stage flick"><div class="flick-img">${scene(A)}</div><div class="flick-img">${scene(B)}</div><div class="flick-blank"></div>
      <button class="btn primary demo-go">▶ Lancer</button><div class="flick-time" hidden>0,0 s</div></div>
    <div class="demo-after"><button class="btn ghost block" id="found" hidden>✋ Trouvé !</button></div>`;
  const stage = body.querySelector('.demo-stage');
  const [ia, ib] = stage.querySelectorAll('.flick-img');
  const blank = stage.querySelector('.flick-blank');
  const time = stage.querySelector('.flick-time');
  const found = body.querySelector('#found');
  let phase = 0, timer, t0, clock;
  const seq = [[ia, 240], [blank, 90], [ib, 240], [blank, 90]];
  const tick = () => {
    [ia, ib, blank].forEach((x) => (x.style.opacity = 0));
    const [el, ms] = seq[phase % 4];
    el.style.opacity = 1;
    phase++;
    timer = setTimeout(tick, reduced() ? ms * 2 : ms);
  };
  ib.style.opacity = 0; blank.style.opacity = 0;
  stage.querySelector('.demo-go').onclick = (e) => {
    e.target.remove(); sound('tap'); found.hidden = false; time.hidden = false;
    t0 = performance.now();
    clock = setInterval(() => { time.textContent = `${((performance.now() - t0) / 1000).toFixed(1).replace('.', ',')} s`; }, 100);
    tick();
  };
  found.onclick = () => {
    clearTimeout(timer); clearInterval(clock);
    const secs = ((performance.now() - t0) / 1000).toFixed(1).replace('.', ',');
    [ia, ib].forEach((x) => (x.style.opacity = 0)); ia.style.opacity = 1; blank.style.opacity = 0;
    const opts = shuffle(CHANGES);
    body.querySelector('.demo-after').innerHTML = `<p class="ex-q small-q">Qu'est-ce qui changeait ? (${secs} s)</p>
      <div class="choices">${opts.map((o) => `<button class="choice" data-id="${o.id}">${esc(o.label)}</button>`).join('')}</div>`;
    body.querySelectorAll('.demo-after .choice').forEach((b) => (b.onclick = () => {
      const ok = b.dataset.id === ch.id;
      body.querySelectorAll('.demo-after .choice').forEach((x) => { x.disabled = true; if (x.dataset.id === ch.id) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
      // Afficher les deux images côte à côte
      stage.classList.add('side');
      [ia, ib].forEach((x) => (x.style.opacity = 1));
      body.querySelector('.demo-after').insertAdjacentHTML('beforeend', `<div class="demo-reveal"><p>${ok ? `<strong>Trouvé en ${secs} s.</strong>` : `<strong>Non : c'était ${esc(ch.label.toLowerCase())}.</strong>`} Regardez les deux images côte à côte : le changement est énorme.</p>
        <p>Sans le flash gris, vous l'auriez vu instantanément. Le flash efface le signal de mouvement, et le cerveau ne compare pas deux « photos » : il garde un résumé. C'est la <strong>cécité au changement</strong> (Rensink, O'Regan et Clark, 1997).</p></div>`);
      sound(ok ? 'ok' : 'ko');
      done();
    }));
  };
}

export const DEMOS = { inattention, flicker };
export function mountDemo(name, body, done) {
  const d = DEMOS[name];
  if (!d) { done(); return; }
  d(body, done);
}
