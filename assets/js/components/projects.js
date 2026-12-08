/** Seção de projetos: filtros por categoria e cards em formato de estudo de caso. */
import { projects, categories } from '../data/projects.js';
import { site } from '../data/site.js';
import { esc, tx } from '../core/dom.js';
import { t, ui } from '../core/i18n.js';
import { icon } from '../core/icons.js';
import { renderVisual } from './visuals.js';
import { sectionHeader } from './sectionHeader.js';

/** Projetos ordenados: destaques primeiro, mantendo a ordem do arquivo. */
export const orderedProjects = () =>
  [...projects].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));

const categoryLabel = (id) => t(categories.find((c) => c.id === id)?.label) || id;

/** Categorias que têm ao menos um projeto. */
const usedCategories = () => categories.filter((c) => projects.some((p) => p.categories.includes(c.id)));

function card(p, i) {
  const cover = renderVisual(p.cover, { compact: true });
  const cats = p.categories.map((c) => `<li>${esc(categoryLabel(c))}</li>`).join('');
  const kpis = (p.highlights || []).slice(0, 3).map((h) => `
      <li><span class="kpi-value">${esc(h.value)}</span><span class="kpi-label">${tx(h.label)}</span></li>`).join('');
  const stack = p.stack.slice(0, 6).map((s) => `<li>${esc(s)}</li>`).join('');
  const more = p.stack.length > 6 ? `<li class="chip-more">+${p.stack.length - 6}</li>` : '';
  return `
  <article class="project-card reveal${p.featured ? ' is-featured' : ''}" data-categories="${esc(p.categories.join(' '))}" style="--d:${(i % 2) * 80}ms">
    <a class="card-cover" href="#/projeto/${esc(p.slug)}" tabindex="-1" aria-hidden="true">
      ${cover}
      ${p.cover?.illustrative ? `<span class="cover-badge">${esc(t({ pt: 'Ilustração', en: 'Illustration' }))}</span>` : ''}
    </a>
    <div class="card-body">
      <ul class="card-cats">${cats}</ul>
      <h3 class="card-title"><a href="#/projeto/${esc(p.slug)}">${tx(p.title)}</a></h3>
      <p class="card-summary">${tx(p.summary)}</p>
      ${kpis ? `<ul class="card-kpis" style="--n:${Math.min(3, p.highlights.length)}">${kpis}</ul>` : ''}
      <ul class="chips" aria-label="${esc(ui('stack'))}">${stack}${more}</ul>
      <div class="card-actions">
        <a class="btn btn-sm btn-primary" href="#/projeto/${esc(p.slug)}">${esc(ui('viewCase'))}${icon('arrowRight', { size: 16 })}</a>
        ${p.repo ? `<a class="btn btn-sm btn-ghost" href="${esc(p.repo)}" target="_blank" rel="noopener">${icon('github', { size: 16 })}${esc(ui('repository'))}</a>` : ''}
      </div>
    </div>
  </article>`;
}

export function renderProjects(activeFilter = 'all') {
  const list = orderedProjects();
  const cats = usedCategories();
  const btn = (id, label, count) => `
    <button type="button" class="filter${activeFilter === id ? ' is-active' : ''}" data-filter="${esc(id)}" aria-pressed="${activeFilter === id}">
      ${esc(label)}<span class="filter-count">${count}</span>
    </button>`;
  const filters = [btn('all', ui('all'), list.length)]
    .concat(cats.map((c) => btn(c.id, t(c.label), projects.filter((p) => p.categories.includes(c.id)).length)))
    .join('');
  return `
  <div class="container">
    ${sectionHeader(site.sections.projects)}
    <div class="filters reveal" role="group" aria-label="${esc(ui('filterLabel'))}">${filters}</div>
    <div class="project-grid" id="project-grid">${list.map(card).join('')}</div>
    <p class="empty-state" hidden>${esc(ui('noProjects'))}</p>
  </div>`;
}

/** Aplica o filtro sem re-renderizar (mantém as animações e o foco). */
export function applyFilter(root, id) {
  root.querySelectorAll('.filter').forEach((b) => {
    const on = b.dataset.filter === id;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-pressed', String(on));
  });
  let visible = 0;
  root.querySelectorAll('.project-card').forEach((c) => {
    const show = id === 'all' || c.dataset.categories.split(' ').includes(id);
    c.hidden = !show;
    if (show) { visible++; c.classList.add('is-visible'); }
  });
  root.querySelector('.empty-state').hidden = visible > 0;
}
