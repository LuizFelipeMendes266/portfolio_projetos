/**
 * Visual do hero: rede neural em camadas com sinais percorrendo as conexões.
 * Leve (canvas 2D), pausa fora da tela e respeita prefers-reduced-motion.
 */
import { prefersReducedMotion } from '../core/dom.js';

export function initNeuralCanvas(canvas) {
  if (!canvas || !canvas.getContext) return () => {};
  const ctx = canvas.getContext('2d');
  const css = getComputedStyle(document.documentElement);
  const C1 = css.getPropertyValue('--accent').trim() || '#22d3ee';
  const C2 = css.getPropertyValue('--accent-2').trim() || '#8b7cf6';
  let w = 0, h = 0, dpr = 1, nodes = [], edges = [], pulses = [], raf = 0, running = false, t0 = 0;

  function layout() {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = rect.width; h = rect.height;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const mobile = w < 760;
    const layers = mobile ? [3, 5, 5, 2] : [4, 7, 9, 7, 3];
    const vh = Math.min(h, window.innerHeight);
    const x0 = mobile ? w * 0.08 : w * 0.56;
    const x1 = mobile ? w * 0.92 : w * 0.95;
    const yTop = mobile ? vh * 0.08 : h * 0.16;
    const yBot = mobile ? vh * 0.3 : h * 0.84;
    nodes = []; edges = [];
    layers.forEach((n, li) => {
      const x = x0 + ((x1 - x0) * li) / (layers.length - 1);
      for (let i = 0; i < n; i++) {
        const y = yTop + ((yBot - yTop) * (i + 1)) / (n + 1);
        nodes.push({ x, y, li, phase: Math.random() * Math.PI * 2 });
      }
    });
    for (let li = 0; li < layers.length - 1; li++) {
      const a = nodes.filter((n) => n.li === li), b = nodes.filter((n) => n.li === li + 1);
      a.forEach((p) => b.forEach((q) => { if (Math.random() < 0.62) edges.push({ p, q, wgt: Math.random() }); }));
    }
    pulses = [];
  }

  function spawn() {
    if (!edges.length) return;
    // um sinal começa na primeira camada e se propaga
    const starts = edges.filter((e) => e.p.li === 0);
    const e = starts[(Math.random() * starts.length) | 0];
    pulses.push({ e, t: 0, speed: 0.008 + Math.random() * 0.01, color: Math.random() < 0.75 ? C1 : C2 });
  }

  function draw(time = 0) {
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 1;
    for (const e of edges) {
      ctx.strokeStyle = `rgba(148, 163, 184, ${0.05 + e.wgt * 0.08})`;
      ctx.beginPath(); ctx.moveTo(e.p.x, e.p.y); ctx.lineTo(e.q.x, e.q.y); ctx.stroke();
    }
    for (const p of pulses) {
      const x = p.e.p.x + (p.e.q.x - p.e.p.x) * p.t;
      const y = p.e.p.y + (p.e.q.y - p.e.p.y) * p.t;
      const g = ctx.createRadialGradient(x, y, 0, x, y, 10);
      g.addColorStop(0, p.color); g.addColorStop(1, 'transparent');
      ctx.fillStyle = g; ctx.globalAlpha = 0.9;
      ctx.beginPath(); ctx.arc(x, y, 10, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
    }
    for (const n of nodes) {
      const glow = 0.5 + 0.5 * Math.sin(time / 900 + n.phase);
      ctx.fillStyle = '#0b0d12';
      ctx.strokeStyle = n.li % 2 ? C2 : C1;
      ctx.globalAlpha = 0.35 + glow * 0.45;
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(n.x, n.y, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.globalAlpha = 1;
    }
  }

  function step(time) {
    if (!running) return;
    if (time - t0 > 160) { spawn(); t0 = time; }
    for (const p of pulses) p.t += p.speed;
    const next = [];
    for (const p of pulses) {
      if (p.t < 1) { next.push(p); continue; }
      const outs = edges.filter((e) => e.p === p.e.q);
      if (outs.length && Math.random() < 0.85) next.push({ ...p, e: outs[(Math.random() * outs.length) | 0], t: 0 });
    }
    pulses = next.slice(-60);
    draw(time);
    raf = requestAnimationFrame(step);
  }

  const start = () => { if (!running && !prefersReducedMotion()) { running = true; raf = requestAnimationFrame(step); } };
  const stop = () => { running = false; cancelAnimationFrame(raf); };

  layout(); draw();
  const io = new IntersectionObserver(([en]) => (en.isIntersecting ? start() : stop()));
  io.observe(canvas);
  let rt;
  const onResize = () => { clearTimeout(rt); rt = setTimeout(() => { layout(); draw(); }, 150); };
  window.addEventListener('resize', onResize);
  return () => { stop(); io.disconnect(); window.removeEventListener('resize', onResize); };
}
