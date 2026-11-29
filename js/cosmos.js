// Ciel animé : étoiles scintillantes, réseau de neurones-constellations, étoiles filantes.
// Le tout sur un seul canvas, mis en pause quand l'onglet est caché.
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initSky() {
  const cv = document.getElementById('sky');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  let w, h, dpr, stars = [], nodes = [], meteors = [], raf = 0, t = 0;
  let px = 0, py = 0, tx = 0, ty = 0; // parallaxe du pointeur

  const resize = () => {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    w = innerWidth; h = innerHeight;
    cv.width = w * dpr; cv.height = h * dpr;
    cv.style.width = `${w}px`; cv.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(380, (w * h) / 4200));
    stars = Array.from({ length: n }, () => {
      const z = Math.random();
      return {
        x: Math.random() * w, y: Math.random() * h, z,
        r: 0.25 + z * z * 1.5,
        tw: Math.random() * Math.PI * 2, sp: 0.4 + Math.random() * 1.6,
        hue: Math.random() < 0.18 ? 'gold' : Math.random() < 0.3 ? 'blue' : 'white',
      };
    });
    const m = Math.round(Math.min(26, 10 + w / 90));
    nodes = Array.from({ length: m }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.07, vy: (Math.random() - 0.5) * 0.07,
      p: Math.random() * Math.PI * 2,
    }));
  };

  const color = (s, a) => s.hue === 'gold' ? `rgba(245,220,160,${a})` : s.hue === 'blue' ? `rgba(180,205,255,${a})` : `rgba(240,238,255,${a})`;

  const draw = () => {
    t += 1;
    px += (tx - px) * 0.04; py += (ty - py) * 0.04;
    const scroll = window.scrollY || 0;
    ctx.clearRect(0, 0, w, h);

    // Étoiles (plusieurs profondeurs : les proches bougent davantage)
    for (const s of stars) {
      const a = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(s.tw + t * 0.02 * s.sp));
      let x = s.x + px * s.z * 14, y = (s.y - scroll * s.z * 0.08 + py * s.z * 10) % h;
      if (y < 0) y += h;
      ctx.beginPath();
      ctx.fillStyle = color(s, a * (0.4 + s.z * 0.6));
      ctx.arc(x, y, s.r, 0, Math.PI * 2);
      ctx.fill();
      if (s.r > 1.25) { // halo en croix des étoiles brillantes
        ctx.strokeStyle = color(s, a * 0.25);
        ctx.lineWidth = 0.6;
        ctx.beginPath(); ctx.moveTo(x - s.r * 4, y); ctx.lineTo(x + s.r * 4, y); ctx.moveTo(x, y - s.r * 4); ctx.lineTo(x, y + s.r * 4); ctx.stroke();
      }
    }

    // Réseau de neurones : des liens d'or se tissent entre les nœuds proches
    const max = Math.min(220, w / 4.5);
    for (const n of nodes) {
      n.x += n.vx; n.y += n.vy;
      if (n.x < -40) n.x = w + 40; if (n.x > w + 40) n.x = -40;
      if (n.y < -40) n.y = h + 40; if (n.y > h + 40) n.y = -40;
    }
    ctx.lineWidth = 0.7;
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < max) {
          const al = (1 - d / max) * 0.16;
          ctx.strokeStyle = `rgba(227,194,122,${al})`;
          ctx.beginPath();
          // légère courbe, comme une dendrite
          const mx = (a.x + b.x) / 2 + Math.sin(t * 0.004 + i) * 12, my = (a.y + b.y) / 2 + Math.cos(t * 0.004 + j) * 12;
          ctx.moveTo(a.x, a.y); ctx.quadraticCurveTo(mx, my, b.x, b.y); ctx.stroke();
        }
      }
      const pulse = 0.5 + 0.5 * Math.sin(t * 0.03 + a.p);
      const g = ctx.createRadialGradient(a.x, a.y, 0, a.x, a.y, 9);
      g.addColorStop(0, `rgba(245,220,160,${0.5 * pulse + 0.15})`);
      g.addColorStop(1, 'rgba(245,220,160,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(a.x, a.y, 9, 0, Math.PI * 2); ctx.fill();
    }

    // Étoiles filantes, rares
    if (Math.random() < 0.0035 && meteors.length < 2) {
      meteors.push({ x: Math.random() * w * 0.8 + w * 0.2, y: Math.random() * h * 0.4, vx: -(5 + Math.random() * 4), vy: 2 + Math.random() * 2.5, life: 0 });
    }
    meteors = meteors.filter((m) => {
      m.x += m.vx; m.y += m.vy; m.life += 1;
      const a = Math.max(0, 1 - m.life / 55);
      const g = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 14, m.y - m.vy * 14);
      g.addColorStop(0, `rgba(255,245,215,${a})`);
      g.addColorStop(1, 'rgba(255,245,215,0)');
      ctx.strokeStyle = g; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(m.x - m.vx * 14, m.y - m.vy * 14); ctx.stroke();
      return m.life < 55;
    });

    raf = requestAnimationFrame(draw);
  };

  resize();
  addEventListener('resize', () => { resize(); if (reduced()) { cancelAnimationFrame(raf); draw(); cancelAnimationFrame(raf); } });
  addEventListener('pointermove', (e) => { tx = (e.clientX / w - 0.5) * 2; ty = (e.clientY / h - 0.5) * 2; }, { passive: true });
  document.addEventListener('visibilitychange', () => {
    cancelAnimationFrame(raf);
    if (!document.hidden && !reduced()) raf = requestAnimationFrame(draw);
  });
  if (reduced()) { draw(); cancelAnimationFrame(raf); } else raf = requestAnimationFrame(draw);
}

// Voile de brume entre deux pages
export function mistTransition() {
  if (reduced()) return;
  const v = document.getElementById('mist');
  if (!v) return;
  v.classList.remove('on'); void v.offsetWidth; v.classList.add('on');
}
