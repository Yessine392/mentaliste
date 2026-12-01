// Effets visuels : anneaux de progression, confettis, vibrations, halo lumineux
export function ring(pct, { size = 64, stroke = 7, color = 'url(#ringGrad)', label = '' } = {}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const off = c * (1 - Math.min(100, Math.max(0, pct)) / 100);
  return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-label="${pct} %">
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="ring-bg" stroke-width="${stroke}"/>
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="ring-fg" stroke="${color}" stroke-width="${stroke}"
      stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${c.toFixed(2)}" style="--off:${off.toFixed(2)}" transform="rotate(-90 ${size / 2} ${size / 2})"/>
    ${label ? `<text x="50%" y="50%" dominant-baseline="central" text-anchor="middle" class="ring-label">${label}</text>` : ''}
  </svg>`;
}

export function haptic(kind) {
  try { if (navigator.vibrate) navigator.vibrate(kind === 'ko' ? [30, 40, 30] : 12); } catch { /* pas de vibration */ }
}

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function confetti(n = 90) {
  if (reduced()) return;
  const cv = document.createElement('canvas');
  cv.className = 'confetti';
  const dpr = window.devicePixelRatio || 1;
  cv.width = innerWidth * dpr;
  cv.height = innerHeight * dpr;
  document.body.appendChild(cv);
  const ctx = cv.getContext('2d');
  ctx.scale(dpr, dpr);
  const colors = ['#f4c36b', '#c4b0ff', '#8a63ff', '#4ad295', '#ff8fb1', '#7cc4f0'];
  const ps = Array.from({ length: n }, () => ({
    x: innerWidth / 2 + (Math.random() - 0.5) * 120, y: innerHeight * 0.35,
    vx: (Math.random() - 0.5) * 12, vy: -Math.random() * 12 - 4,
    s: 4 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3,
    c: colors[(Math.random() * colors.length) | 0],
  }));
  let t = 0;
  const tick = () => {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ps.forEach((p) => {
      p.vy += 0.32; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
      ctx.globalAlpha = Math.max(0, 1 - t / 110);
      ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
      ctx.restore();
    });
    if (++t < 120) requestAnimationFrame(tick); else cv.remove();
  };
  tick();
}

// Halo qui suit le pointeur sur les cartes (ordinateur)
export function initSpotlight() {
  if (!window.matchMedia('(hover: hover)').matches) return;
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest?.('.card');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
}

// Barre de lecture en haut de l'écran
export function initReadProgress() {
  const bar = document.getElementById('readbar');
  if (!bar) return;
  const upd = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${h > 40 ? Math.min(1, scrollY / h) : 0})`;
  };
  addEventListener('scroll', upd, { passive: true });
  addEventListener('hashchange', () => setTimeout(upd, 50));
}

// « +XP » qui s'envole depuis un élément
export function floatXp(anchor, text) {
  if (!anchor || reduced()) return;
  const r = anchor.getBoundingClientRect();
  const el = document.createElement('div');
  el.className = 'float-xp';
  el.textContent = text;
  el.style.left = `${r.left + r.width / 2}px`;
  el.style.top = `${r.top}px`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1100);
}

// Radar des compétences (SVG). axes = [{ label, icon, v (0-100), c }]
export function radar(axes, size = 260) {
  const cx = size / 2, cy = size / 2, R = size / 2 - 38, n = axes.length;
  const pt = (i, v) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n; return [cx + Math.cos(a) * R * v, cy + Math.sin(a) * R * v]; };
  const poly = (v) => axes.map((ax, i) => pt(i, typeof v === 'number' ? v : Math.max(0.04, ax.v / 100)).map((x) => x.toFixed(1)).join(',')).join(' ');
  return `<svg class="radar" viewBox="0 0 ${size} ${size}" role="img" aria-label="Profil de compétences">
    <defs><radialGradient id="radarFill"><stop offset="0" stop-color="#f472b6" stop-opacity=".55"/><stop offset="1" stop-color="#8b5cf6" stop-opacity=".35"/></radialGradient></defs>
    ${[0.25, 0.5, 0.75, 1].map((k) => `<polygon points="${poly(k)}" class="radar-grid"/>`).join('')}
    ${axes.map((_, i) => { const [x, y] = pt(i, 1); return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" class="radar-grid"/>`; }).join('')}
    <polygon points="${poly()}" class="radar-shape"/>
    ${axes.map((ax, i) => { const [x, y] = pt(i, Math.max(0.04, ax.v / 100)); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="${ax.c}" class="radar-dot"/>`; }).join('')}
    ${axes.map((ax, i) => { const [x, y] = pt(i, 1.22); return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" dominant-baseline="central" class="radar-label">${ax.icon} ${ax.label}</text><text x="${x.toFixed(1)}" y="${(y + 14).toFixed(1)}" text-anchor="middle" class="radar-val">${ax.v} %</text>`; }).join('')}
  </svg>`;
}
