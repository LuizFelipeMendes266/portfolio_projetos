/**
 * VISUAIS DOS PROJETOS
 * ------------------------------------------------------------------
 * Gera gráficos e diagramas leves (SVG/HTML, sem bibliotecas) a partir de
 * especificações declaradas em data/projects.js.
 *
 * Tipos disponíveis (campo `type`):
 *   image        { src, alt }                         imagem
 *   bars         { title, items:[{label,value,highlight}], lowerIsBetter }
 *   pipeline     { steps:[{label, sub}], compact }    diagrama de fluxo
 *   scatter      { title, illustrative: true }        dispersão esquemática de clusters
 *   profiles     { features:[], rows:[{label, levels:[0..2]}] }  mapa de perfis
 *   scale        { title, items:[{label, range}] }    faixas ordenadas
 *   metrics      { items:[{value, label}] }           indicadores
 *   table        { title, columns:[], rows:[[]] }     tabela
 *   placeholder  { label }                            espaço reservado elegante
 *
 * Visuais esquemáticos (sem dados reais) devem usar `illustrative: true`;
 * o site exibe automaticamente o aviso correspondente.
 */
import { esc, tx } from '../core/dom.js';
import { t, ui, getLang } from '../core/i18n.js';

const fmt = (n) => (Math.abs(n) >= 100 ? Math.round(n).toLocaleString('en-US') : String(n));

/* ---------------------------------------------------------------- bars */
function bars(spec, { compact } = {}) {
  const max = Math.max(...spec.items.map((d) => d.value));
  const title = spec.title ? t(spec.title) : '';

  if (compact) {
    // Colunas verticais para a capa do card
    const w = 320, h = 180, pad = 22, gap = 14;
    const n = spec.items.length;
    const bw = (w - pad * 2 - gap * (n - 1)) / n;
    const cols = spec.items.map((d, i) => {
      const bh = Math.max(4, (d.value / max) * (h - 64));
      const x = pad + i * (bw + gap);
      const y = h - 30 - bh;
      return `<g class="viz-bar${d.highlight ? ' is-hl' : ''}" style="--i:${i}">
        <title>${esc(d.label)}: ${fmt(d.value)}</title>
        <path d="M${x},${h - 30} v${-(bh - 4)} q0,-4 4,-4 h${bw - 8} q4,0 4,4 v${bh - 4} z"/>
        <text class="viz-label" x="${x + bw / 2}" y="${h - 14}" text-anchor="middle">${esc(d.label)}</text>
        ${d.highlight ? `<text class="viz-value" x="${x + bw / 2}" y="${y - 8}" text-anchor="middle">${fmt(d.value)}</text>` : ''}
      </g>`;
    }).join('');
    return `<svg class="viz viz-bars-v" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}">
      <line class="viz-axis" x1="${pad}" x2="${w - pad}" y1="${h - 30}" y2="${h - 30}"/>
      ${cols}
      <text class="viz-caption" x="${pad}" y="18">${esc(title)}</text>
    </svg>`;
  }

  // Barras horizontais com rótulo direto (detalhe do projeto)
  const rows = spec.items.map((d, i) => `
    <div class="hbar${d.highlight ? ' is-hl' : ''}" style="--w:${((d.value / max) * 100).toFixed(1)}%;--i:${i}" title="${esc(d.label)}: ${fmt(d.value)}">
      <span class="hbar-label">${esc(d.label)}</span>
      <span class="hbar-track"><span class="hbar-fill"></span></span>
      <span class="hbar-value">${fmt(d.value)}</span>
    </div>`).join('');
  return `<figure class="viz-block">
    ${title ? `<figcaption class="viz-title">${esc(title)}</figcaption>` : ''}
    <div class="hbars" role="list">${rows}</div>
  </figure>`;
}

/* ------------------------------------------------------------ pipeline */
function pipeline(spec, { compact } = {}) {
  if (compact || spec.compact) {
    const nodes = spec.steps.map((s, i) => `<span class="pipe-node" style="--i:${i}">${tx(s.label)}</span>`)
      .join('<span class="pipe-link" aria-hidden="true"></span>');
    const badges = spec.badges?.length ? `<div class="pipe-badges">${spec.badges.map((b) => `<span>${tx(b)}</span>`).join('')}</div>` : '';
    return `<div class="viz pipe-cover" role="img" aria-label="${esc(spec.steps.map((s) => t(s.label)).join(' → '))}">
      ${spec.title ? `<span class="pipe-cover-title">${tx(spec.title)}</span>` : ''}
      <div class="pipe pipe-compact">${nodes}</div>${badges}
    </div>`;
  }
  const nodes = spec.steps.map((s, i) => `
    <li class="pipe-step" style="--i:${i}">
      <span class="pipe-index">${String(i + 1).padStart(2, '0')}</span>
      <strong>${tx(s.label)}</strong>
      ${s.sub ? `<small>${tx(s.sub)}</small>` : ''}
    </li>`).join('');
  return `<figure class="viz-block">
    ${spec.title ? `<figcaption class="viz-title">${tx(spec.title)}</figcaption>` : ''}
    <ol class="pipe pipe-full" style="--n:${spec.steps.length}">${nodes}</ol>
  </figure>`;
}

/* ------------------------------------------------------------- scatter */
// Gerador determinístico para que a ilustração seja sempre igual.
function rng(seed) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}
function gauss(r) {
  return Math.sqrt(-2 * Math.log(r() || 1e-9)) * Math.cos(2 * Math.PI * r());
}
function scatter(spec, { compact } = {}) {
  const w = 320, h = 180;
  const r = rng(7);
  const centers = [[95, 110], [190, 62], [240, 128]];
  const shapes = ['circle', 'square', 'diamond'];
  let pts = '';
  centers.forEach(([cx, cy], k) => {
    for (let i = 0; i < 26; i++) {
      const x = cx + gauss(r) * 22, y = cy + gauss(r) * 14;
      if (shapes[k] === 'circle') pts += `<circle class="c${k}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.6"/>`;
      else if (shapes[k] === 'square') pts += `<rect class="c${k}" x="${(x - 3.2).toFixed(1)}" y="${(y - 3.2).toFixed(1)}" width="6.4" height="6.4" rx="1"/>`;
      else pts += `<path class="c${k}" d="M${x.toFixed(1)},${(y - 4.2).toFixed(1)} l4.2,4.2 l-4.2,4.2 l-4.2,-4.2 z"/>`;
    }
  });
  const legend = [0, 1, 2].map((k) => `<span class="lg"><i class="sw c${k} s-${shapes[k]}"></i>Cluster ${k}</span>`).join('');
  const svg = `<svg class="viz viz-scatter" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(t(spec.title))}. ${esc(ui('illustrative'))}">
    <line class="viz-axis" x1="24" x2="${w - 16}" y1="${h - 20}" y2="${h - 20}"/>
    <line class="viz-axis" x1="24" x2="24" y1="16" y2="${h - 20}"/>
    <text class="viz-label" x="${w - 16}" y="${h - 6}" text-anchor="end">PC1</text>
    <text class="viz-label" x="8" y="22">PC2</text>
    ${pts}
    ${compact ? `<text class="viz-caption" x="34" y="24">${esc(t(spec.title))}</text>` : ''}
  </svg>`;
  if (compact) return svg;
  return `<figure class="viz-block">
    <figcaption class="viz-title">${tx(spec.title)}</figcaption>
    ${svg}<div class="viz-legend">${legend}</div>
  </figure>`;
}

/* ------------------------------------------------------------ profiles */
function profiles(spec) {
  const words = { pt: ['Baixo', 'Médio', 'Alto'], en: ['Low', 'Medium', 'High'] };
  const word = (v) => {
    const w = words[getLang()] || words.en;
    if (v === 0.5) return `${w[0]}–${w[1]}`;
    return w[Math.round(v)];
  };
  const head = spec.features.map((f) => `<th scope="col">${tx(f)}</th>`).join('');
  const rows = spec.rows.map((r) => `<tr><th scope="row">${esc(r.label)}</th>${r.levels.map((v) =>
    `<td><span class="lvl" style="--lvl:${v / 2}">${word(v)}</span></td>`).join('')}</tr>`).join('');
  return `<figure class="viz-block">
    <figcaption class="viz-title">${esc(t({ pt: 'Perfil qualitativo dos clusters', en: 'Qualitative cluster profiles' }))}</figcaption>
    <div class="table-wrap"><table class="viz-profiles"><thead><tr><th></th>${head}</tr></thead><tbody>${rows}</tbody></table></div>
  </figure>`;
}

/* --------------------------------------------------------------- scale */
function scale(spec) {
  const n = spec.items.length;
  const cells = spec.items.map((d, i) => `<li style="--s:${(i + 1) / n}"><strong>${esc(d.label)}</strong><small>${esc(d.range)}</small></li>`).join('');
  return `<figure class="viz-block">
    ${spec.title ? `<figcaption class="viz-title">${tx(spec.title)}</figcaption>` : ''}
    <ol class="viz-scale">${cells}</ol>
  </figure>`;
}

/* ------------------------------------------------------------- metrics */
function metrics(spec) {
  return `<div class="viz-metrics">${spec.items.map((m) =>
    `<div class="metric"><span class="metric-value">${esc(m.value)}</span><span class="metric-label">${tx(m.label)}</span></div>`).join('')}</div>`;
}

/* --------------------------------------------------------------- table */
function table(spec) {
  return `<figure class="viz-block">
    ${spec.title ? `<figcaption class="viz-title">${tx(spec.title)}</figcaption>` : ''}
    <div class="table-wrap"><table class="viz-table">
      <thead><tr>${spec.columns.map((c) => `<th scope="col">${tx(c)}</th>`).join('')}</tr></thead>
      <tbody>${spec.rows.map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${tx(c)}</th>` : `<td>${tx(c)}</td>`)).join('')}</tr>`).join('')}</tbody>
    </table></div>
  </figure>`;
}

/* --------------------------------------------------------- placeholder */
function placeholderViz(spec) {
  return `<div class="viz viz-placeholder" role="img" aria-label="${esc(t(spec.label) || 'placeholder')}">
    <svg viewBox="0 0 320 180" aria-hidden="true"><defs><pattern id="ph-grid" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0H0V16" fill="none"/></pattern></defs><rect width="320" height="180" fill="url(#ph-grid)"/></svg>
    <span>${tx(spec.label || '')}</span>
  </div>`;
}

/* --------------------------------------------------------------- image */
function image(spec) {
  return `<img class="viz viz-image" src="${esc(spec.src)}" alt="${tx(spec.alt)}" loading="lazy" decoding="async">`;
}

const RENDERERS = { bars, pipeline, scatter, profiles, scale, metrics, table, placeholder: placeholderViz, image };

/** Renderiza um visual. `compact` = versão para capa de card. */
export function renderVisual(spec, opts = {}) {
  if (!spec) return placeholderViz({ label: '' });
  const fn = RENDERERS[spec.type];
  if (!fn) return placeholderViz({ label: spec.type });
  const out = fn(spec, opts);
  if (spec.illustrative && !opts.compact) {
    return `${out}<p class="viz-note">${esc(ui('illustrative'))}</p>`;
  }
  return out;
}
