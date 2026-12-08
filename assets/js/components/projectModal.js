/**
 * Estudo de caso do projeto em um <dialog> acessível.
 * Abre a partir da URL (#/projeto/<slug>), o que permite compartilhar o link.
 */
import { site } from '../data/site.js';
import { categories } from '../data/projects.js';
import { esc, tx, placeholder } from '../core/dom.js';
import { t, ui } from '../core/i18n.js';
import { icon } from '../core/icons.js';
import { renderVisual } from './visuals.js';
import { orderedProjects } from './projects.js';

const SECTION_ORDER = ['overview', 'problem', 'dataset', 'methodology', 'implementation', 'results'];

function sectionContent(sec) {
  if (!sec) return '';
  let html = '';
  if (sec.text) html += `<p>${tx(sec.text)}</p>`;
  if (sec.list?.length) html += `<ul class="case-list">${sec.list.map((li) => `<li>${tx(li)}</li>`).join('')}</ul>`;
  if (sec.visuals?.length) html += sec.visuals.map((v) => renderVisual(v)).join('');
  if (sec.images?.length) {
    html += `<div class="case-gallery">${sec.images.map((img) => `
      <figure>
        <a href="${esc(img.src)}" target="_blank" rel="noopener"><img src="${esc(img.src)}" alt="${tx(img.alt)}" loading="lazy" decoding="async"></a>
        ${img.caption ? `<figcaption>${tx(img.caption)}</figcaption>` : ''}
      </figure>`).join('')}</div>`;
  }
  return html;
}

export function renderCaseStudy(slug) {
  const list = orderedProjects();
  const idx = list.findIndex((p) => p.slug === slug);
  if (idx < 0) return null;
  const p = list[idx];
  const prev = list[(idx - 1 + list.length) % list.length];
  const next = list[(idx + 1) % list.length];
  const labels = site.ui.caseSections;

  const sections = SECTION_ORDER.map((key, i) => {
    const body = sectionContent(p.caseStudy?.[key]);
    if (!body && !site.showPlaceholders) return '';
    return `<section class="case-section" id="case-${key}">
      <h3><span>${String(i + 1).padStart(2, '0')}</span>${tx(labels[key])}</h3>
      ${body || placeholder(ui('placeholder'))}
    </section>`;
  }).join('');

  const toc = SECTION_ORDER.filter((k) => p.caseStudy?.[k] || site.showPlaceholders)
    .concat(['technologies', 'repository'])
    .map((k) => `<li><a href="#case-${k}" data-case-link>${tx(labels[k])}</a></li>`).join('');

  const kpis = (p.highlights || []).map((h) => `<li><span class="kpi-value">${esc(h.value)}</span><span class="kpi-label">${tx(h.label)}</span></li>`).join('');
  const cats = p.categories.map((c) => `<li>${tx(categories.find((x) => x.id === c)?.label || c)}</li>`).join('');
  const n = SECTION_ORDER.filter((k) => p.caseStudy?.[k] || site.showPlaceholders).length;

  return `
  <div class="case">
    <header class="case-header">
      <div class="case-cover">${renderVisual(p.cover, { compact: true })}</div>
      <div class="case-heading">
        <ul class="card-cats">${cats}</ul>
        <h2 id="case-title">${tx(p.title)}</h2>
        <p class="case-summary">${tx(p.summary)}</p>
        ${kpis ? `<ul class="card-kpis case-kpis" style="--n:${Math.min(3, p.highlights.length)}">${kpis}</ul>` : ''}
        <div class="card-actions">
          ${p.repo ? `<a class="btn btn-sm btn-primary" href="${esc(p.repo)}" target="_blank" rel="noopener">${icon('github', { size: 16 })}${esc(ui('viewRepo'))}</a>` : ''}
          ${p.demo ? `<a class="btn btn-sm btn-ghost" href="${esc(p.demo)}" target="_blank" rel="noopener">${icon('arrowUpRight', { size: 16 })}${esc(ui('demo'))}</a>` : ''}
        </div>
      </div>
    </header>
    <div class="case-layout">
      <nav class="case-toc" aria-label="${tx(p.title)}"><ol>${toc}</ol></nav>
      <div class="case-content">
        ${sections}
        <section class="case-section" id="case-technologies">
          <h3><span>${String(n + 1).padStart(2, '0')}</span>${tx(labels.technologies)}</h3>
          <div class="case-tech">
            <div><span class="eyebrow-sm">${esc(ui('stack'))}</span><ul class="chips">${p.stack.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>
            ${p.techniques?.length ? `<div><span class="eyebrow-sm">${esc(ui('techniques'))}</span><ul class="chips chips-outline">${p.techniques.map((s) => `<li>${tx(s)}</li>`).join('')}</ul></div>` : ''}
          </div>
        </section>
        <section class="case-section" id="case-repository">
          <h3><span>${String(n + 2).padStart(2, '0')}</span>${tx(labels.repository)}</h3>
          ${p.repo ? `<a class="repo-link" href="${esc(p.repo)}" target="_blank" rel="noopener">${icon('github', { size: 22 })}<span>${esc(p.repo.replace('https://github.com/', ''))}</span>${icon('arrowUpRight', { size: 18 })}</a>` : placeholder(ui('placeholder'))}
        </section>
        <nav class="case-pager" aria-label="Projects">
          <a href="#/projeto/${esc(prev.slug)}" rel="prev">${icon('chevronLeft', { size: 18 })}<span><small>${esc(ui('previous'))}</small>${tx(prev.title)}</span></a>
          <a href="#/projeto/${esc(next.slug)}" rel="next"><span><small>${esc(ui('next'))}</small>${tx(next.title)}</span>${icon('chevronRight', { size: 18 })}</a>
        </nav>
      </div>
    </div>
  </div>`;
}

/* ---------------------------------------------------------------- controle */
let dialog;
let lastFocus = null;
let currentSlug = null;

export function initModal() {
  dialog = document.getElementById('case-dialog');
  dialog.addEventListener('close', () => {
    currentSlug = null;
    document.documentElement.classList.remove('has-modal');
    if (location.hash.startsWith('#/projeto/')) {
      history.pushState('', document.title, location.pathname + location.search + '#projects');
    }
    document.title = t(site.meta.title);
    lastFocus?.focus?.({ preventScroll: true });
  });
  // Clique fora do conteúdo fecha
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('click', (e) => {
    if (e.target.closest('[data-action="close-case"]')) dialog.close();
    const link = e.target.closest('[data-case-link]');
    if (link) {
      e.preventDefault();
      dialog.querySelector(link.getAttribute('href'))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}

export function openCase(slug) {
  const html = renderCaseStudy(slug);
  if (!html) return false;
  if (!dialog.open) lastFocus = document.activeElement;
  currentSlug = slug;
  dialog.innerHTML = `
    <div class="dialog-shell">
      <button class="dialog-close" type="button" data-action="close-case" aria-label="${esc(ui('close'))}">${icon('close')}</button>
      <div class="dialog-scroll">${html}</div>
    </div>`;
  dialog.setAttribute('aria-labelledby', 'case-title');
  if (!dialog.open) dialog.showModal();
  dialog.querySelector('.dialog-scroll').scrollTop = 0;
  document.documentElement.classList.add('has-modal');
  const title = dialog.querySelector('#case-title')?.textContent;
  if (title) document.title = `${title} | ${t(site.meta.title).split('|')[0].trim()}`;
  dialog.querySelector('.dialog-close').focus();
  return true;
}

export const refreshCase = () => { if (currentSlug) openCase(currentSlug); };
export const closeCase = () => { if (dialog?.open) dialog.close(); };
